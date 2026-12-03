import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CampaignWrappedSchema,
  LanguageWrappedSchema,
  MediaItemSchema,
  MediaItemWrappedSchema,
  MediaTypeHolderWrappedSchema,
  MetaSchema,
  SourceWrappedSchema,
  SyndicateMarshallerWrappedSchema,
  TagLanguageMarshallerWrappedSchema,
  TagMarshallerWrappedSchema,
  TagTypeMarshallerWrappedSchema,
  YoutubeMetadataSchema,
} from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources/campaigns.json',
    describeRoute({
      description: 'Media Listings for a specific campaign',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CampaignWrappedSchema) } },
          description: 'Returns the list of Campaigns.',
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Campaigns',
      tags: ['campaigns'],
    }),
    validator(
      'query',
      type({
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/campaigns/:id.json',
    describeRoute({
      description: 'Information about a specific campaign',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CampaignWrappedSchema) } },
          description: "Returns the Campaign identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Campaign by ID',
      tags: ['campaigns'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/campaigns/:id/media.json',
    describeRoute({
      description: 'Campaign Listings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MediaItemWrappedSchema) } },
          description: "Returns the list of MediaItems for the Campaign identified by the 'id'.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems by Campaign ID',
      tags: ['campaigns'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'sort?': 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/campaigns/:id/syndicate.:format',
    describeRoute({
      description: 'MediaItem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SyndicateMarshallerWrappedSchema) } },
          description:
            "Renders the list of MediaItems associated with the Tag identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems for Campaign',
      tags: ['campaigns'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        format: 'string',
      }),
    ),
    validator('query', type({ 'displayMethod?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/languages.json',
    describeRoute({
      description: 'Language Listings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(LanguageWrappedSchema).array()) },
          },
          description: 'Returns the list Languages.',
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Languages',
      tags: ['languages'],
    }),
    validator(
      'query',
      type({
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/languages/:id.json',
    describeRoute({
      description: 'Information about a specific language',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(LanguageWrappedSchema).array()) },
          },
          description: "Returns the Language identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Language by ID',
      tags: ['languages'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media.json',
    describeRoute({
      description: 'Media Items Listings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MediaItemWrappedSchema).array()) },
          },
          description: 'Returns the list of MediaItems matching the specified query parameters.',
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems',
      tags: ['media'],
    }),
    validator(
      'query',
      type({
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
        'order?': 'string',
        'mediaTypes?': 'string',
        'name?': 'string',
        'collectionId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nameContains?': 'string',
        'descriptionContains?': 'string',
        'sourceUrl?': 'string',
        'sourceUrlContains?': 'string',
        'customThumbnailUrl?': 'string',
        'customThumbnailUrlContains?': 'string',
        'dateContentAuthored?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dateContentUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dateContentPublished?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dateContentReviewed?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dateSyndicationCaptured?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dateSyndicationUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contentAuthoredSinceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contentAuthoredBeforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contentAuthoredInRange?': 'string',
        'contentUpdatedSinceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contentUpdatedBeforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contentUpdatedInRange?': 'string',
        'contentPublishedSinceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contentPublishedBeforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contentPublishedInRange?': 'string',
        'contentReviewedSinceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contentReviewedBeforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'contentReviewedInRange?': 'string',
        'syndicationCapturedSinceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'syndicationCapturedBeforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'syndicationCapturedInRange?': 'string',
        'syndicationUpdatedSinceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'syndicationUpdatedBeforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'syndicationUpdatedInRange?': 'string',
        'syndicationVisibleSinceDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'syndicationVisibleBeforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'syndicationVisibleInRange?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'languageId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'languageName?': 'string',
        'languageIsoCode?': 'string',
        'hash?': 'string',
        'hashContains?': 'string',
        'sourceId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sourceName?': 'string',
        'sourceNameContains?': 'string',
        'sourceAcronym?': 'string',
        'sourceAcronymContains?': 'string',
        'tagIds?': 'string',
        'restrictToSet?': 'string',
        'createdBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/featured.json',
    describeRoute({
      description: 'Get the list of featured content in the syndication system',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MediaItemSchema).array()) } },
          description: 'Get the list of featured content in the syndication system',
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get the list of featured content in the syndication system',
      tags: ['media'],
    }),
    validator(
      'query',
      type({
        'sort?': 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/mostPopularMedia.:format',
    describeRoute({
      description: 'Get the media with the highest ratings.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MediaItemWrappedSchema).array()) },
          },
          description: 'Returns the list of MediaItems with the highest ratings.',
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems by popularity',
      tags: ['media'],
    }),
    validator('param', type({ format: 'string' })),
    validator(
      'query',
      type({
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/searchResults.json',
    describeRoute({
      description: 'Full search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MediaItemWrappedSchema).array()) },
          },
          description:
            "Returns the list of MediaItems matching the search query 'q'.<p>Please enter keyword or URL in search query 'q'.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems by search query',
      tags: ['media'],
    }),
    validator(
      'query',
      type({
        q: 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id.json',
    describeRoute({
      description: 'Information about a specific media item',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MediaItemWrappedSchema).array()) },
          },
          description: "Returns the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItem by ID',
      tags: ['media'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/content',
    describeRoute({
      description: 'The actual media content (html, image, etc...)',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description:
            "Returns the raw content (html, image, etc...) for the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get content for MediaItem',
      tags: ['media'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'calledByBuild?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/embed.json',
    describeRoute({
      description:
        'Get the javascript or iframe embed code for this item (to embed it on a web page).',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description:
            "Returns the javascript or iframe embed code for the MediaItem identified by 'id'.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get embed code for MediaItem',
      tags: ['media'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'flavor?': 'string',
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'iframeName?': 'string',
        'excludeJquery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeDiv?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'divId?': 'string',
        'displayMethod?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/preview.jpg',
    describeRoute({
      description: 'Get the jpg preview of the content item where applicable.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({})) } },
          description:
            "Returns the JPG preview, where applicable, for the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Tag by ID',
      tags: ['media'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/relatedMedia.:format',
    describeRoute({
      description: 'Get the media related to the current media item.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MediaItemWrappedSchema).array()) },
          },
          description:
            "Returns the list of MediaItems related to the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get related MediaItems by ID',
      tags: ['media'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        format: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/syndicate.:format',
    describeRoute({
      description: 'Get syndicated content.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SyndicateMarshallerWrappedSchema) } },
          description:
            "Returns the syndicated content for a given MediaItem in the specified 'format' (HTML or JSON).",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get syndicated content for MediaItem',
      tags: ['media'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        format: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'cssClass?': 'string',
        'stripStyles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stripScripts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stripImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stripBreaks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stripClasses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'font-size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'imageFloat?': 'string',
        'imageMargin?': 'string',
        'autoplay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'rel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/thumbnail.jpg',
    describeRoute({
      description: 'Get the jpg thumbnail of the content item where applicable.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({})) } },
          description:
            "Returns the JPG thumbnail, where applicable, for the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get JPG thumbnail for MediaItem',
      tags: ['media'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/youtubeMetaData.json',
    describeRoute({
      description: 'Youtube meta-data for a video item.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'callback?': 'string',
                  'meta?': MetaSchema,
                  'results?': type(YoutubeMetadataSchema).array(),
                }),
              ),
            },
          },
          description:
            "Returns the Youtube metadata, where applicable, for the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Youtube metadata for MediaItem',
      tags: ['media'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/mediaTypes.:format',
    describeRoute({
      description: 'Information about media types',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MediaTypeHolderWrappedSchema).array()) },
          },
          description: 'Returns the list of available MediaTypes.',
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaTypes',
      tags: ['mediaTypes'],
    }),
    validator('param', type({ format: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources.json',
    describeRoute({
      description: 'Source Listings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SourceWrappedSchema).array()) } },
          description: 'Returns the list of Sources.',
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Sources',
      tags: ['sources'],
    }),
    validator(
      'query',
      type({
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources/:id.json',
    describeRoute({
      description: 'Information about a specific source.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SourceWrappedSchema).array()) } },
          description: "Returns the Source identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Source by ID',
      tags: ['sources'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources/:id/syndicate.:format',
    describeRoute({
      description: 'MediaItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MediaItemWrappedSchema).array()) },
          },
          description:
            "Renders the list of MediaItems associated with the Source identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems for Source',
      tags: ['sources'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        format: 'string',
      }),
    ),
    validator('query', type({ 'displayMethod?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags.:format',
    describeRoute({
      description: 'List of Tags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TagMarshallerWrappedSchema).array()) },
          },
          description:
            "Returns the list of Tags matching the specified query parameters in the specified 'format'.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Tags',
      tags: ['tags'],
    }),
    validator('param', type({ format: 'string' })),
    validator(
      'query',
      type({
        'sort?': 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'nameContains?': 'string',
        'mediaId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'typeId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'typeName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/tagLanguages.:format',
    describeRoute({
      description: 'List of Tag Languages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TagLanguageMarshallerWrappedSchema).array()),
            },
          },
          description: 'Returns the list of TagLanguages',
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get TagLanguages',
      tags: ['tags'],
    }),
    validator('param', type({ format: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/tagTypes.:format',
    describeRoute({
      description: 'List of Types',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TagTypeMarshallerWrappedSchema).array()) },
          },
          description:
            "Renders the list of MediaItems associated with the Tag identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems for Tag',
      tags: ['tags'],
    }),
    validator('param', type({ format: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id.:format',
    describeRoute({
      description: 'Information about a specific tag',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TagMarshallerWrappedSchema).array()) },
          },
          description: "Returns the Tag identified by the 'id' in the specified 'format'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Tag by ID',
      tags: ['tags'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        format: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id/media.:format',
    describeRoute({
      description: 'MediaItem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MediaItemWrappedSchema).array()) },
          },
          description:
            "Returns the list of MediaItems associated with the Tag identified by the 'id'.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems for Tag',
      tags: ['tags'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        format: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'sort?': 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id/related.:format',
    describeRoute({
      description: 'Information about related tags to a specific tag',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TagMarshallerWrappedSchema).array()) },
          },
          description:
            "Returns the list of Tags related to the Tag identified by the 'id' in the specified format.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get related Tags by ID',
      tags: ['tags'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        format: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'sort?': 'string',
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id/syndicate.:format',
    describeRoute({
      description: 'MediaItem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description:
            "Renders the list of MediaItems associated with the Tag identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems for Tag',
      tags: ['tags'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        format: 'string',
      }),
    ),
    validator('query', type({ 'displayMethod?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/userMediaLists/:id.json',
    describeRoute({
      description: 'Get a specific user media list.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(MediaItemWrappedSchema).array()) },
          },
          description: "Get a specific user media list by 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get UserMediaList by ID',
      tags: ['userMediaLists'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ 'displayMethod?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
