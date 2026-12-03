import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        format: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ displayMethod: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/languages.json',
    describeRoute({
      description: 'Language Listings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(LanguageWrappedSchema)) } },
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
      v.partial(
        v.object({
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/languages/:id.json',
    describeRoute({
      description: 'Information about a specific language',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(LanguageWrappedSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
          content: { 'application/json': { schema: resolver(v.array(MediaItemWrappedSchema)) } },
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
      v.partial(
        v.object({
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
          order: v.string(),
          mediaTypes: v.string(),
          name: v.string(),
          collectionId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nameContains: v.string(),
          descriptionContains: v.string(),
          sourceUrl: v.string(),
          sourceUrlContains: v.string(),
          customThumbnailUrl: v.string(),
          customThumbnailUrlContains: v.string(),
          dateContentAuthored: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          dateContentUpdated: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          dateContentPublished: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          dateContentReviewed: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          dateSyndicationCaptured: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          dateSyndicationUpdated: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          contentAuthoredSinceDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          contentAuthoredBeforeDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          contentAuthoredInRange: v.string(),
          contentUpdatedSinceDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          contentUpdatedBeforeDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          contentUpdatedInRange: v.string(),
          contentPublishedSinceDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          contentPublishedBeforeDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          contentPublishedInRange: v.string(),
          contentReviewedSinceDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          contentReviewedBeforeDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          contentReviewedInRange: v.string(),
          syndicationCapturedSinceDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          syndicationCapturedBeforeDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          syndicationCapturedInRange: v.string(),
          syndicationUpdatedSinceDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          syndicationUpdatedBeforeDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          syndicationUpdatedInRange: v.string(),
          syndicationVisibleSinceDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          syndicationVisibleBeforeDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          syndicationVisibleInRange: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          languageId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          languageName: v.string(),
          languageIsoCode: v.string(),
          hash: v.string(),
          hashContains: v.string(),
          sourceId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sourceName: v.string(),
          sourceNameContains: v.string(),
          sourceAcronym: v.string(),
          sourceAcronymContains: v.string(),
          tagIds: v.string(),
          restrictToSet: v.string(),
          createdBy: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/featured.json',
    describeRoute({
      description: 'Get the list of featured content in the syndication system',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MediaItemSchema)) } },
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
      v.partial(
        v.object({
          sort: v.string(),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/mostPopularMedia.:format',
    describeRoute({
      description: 'Get the media with the highest ratings.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MediaItemWrappedSchema)) } },
          description: 'Returns the list of MediaItems with the highest ratings.',
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems by popularity',
      tags: ['media'],
    }),
    validator('param', v.object({ format: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/searchResults.json',
    describeRoute({
      description: 'Full search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MediaItemWrappedSchema)) } },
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
      v.object({
        q: v.string(),
        max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(MediaItemWrappedSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          calledByBuild: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        flavor: v.optional(v.string()),
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        iframeName: v.optional(v.string()),
        excludeJquery: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        excludeDiv: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        divId: v.optional(v.string()),
        displayMethod: v.optional(v.string()),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
          content: { 'application/json': { schema: resolver(v.array(MediaItemWrappedSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        format: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        format: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        cssClass: v.optional(v.string(), 'syndicate'),
        stripStyles: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        stripScripts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        stripImages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        stripBreaks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        stripClasses: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'font-size': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        imageFloat: v.optional(v.string()),
        imageMargin: v.optional(v.string()),
        autoplay: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        rel: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
                v.partial(
                  v.object({
                    callback: v.string(),
                    meta: MetaSchema,
                    results: v.array(YoutubeMetadataSchema),
                  }),
                ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
            'application/json': { schema: resolver(v.array(MediaTypeHolderWrappedSchema)) },
          },
          description: 'Returns the list of available MediaTypes.',
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaTypes',
      tags: ['mediaTypes'],
    }),
    validator('param', v.object({ format: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources.json',
    describeRoute({
      description: 'Source Listings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SourceWrappedSchema)) } },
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
      v.partial(
        v.object({
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources/:id.json',
    describeRoute({
      description: 'Information about a specific source.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SourceWrappedSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
          content: { 'application/json': { schema: resolver(v.array(MediaItemWrappedSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        format: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ displayMethod: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags.:format',
    describeRoute({
      description: 'List of Tags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(TagMarshallerWrappedSchema)) },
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
    validator('param', v.object({ format: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          name: v.string(),
          nameContains: v.string(),
          mediaId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          typeId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          typeName: v.string(),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(TagLanguageMarshallerWrappedSchema)) },
          },
          description: 'Returns the list of TagLanguages',
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get TagLanguages',
      tags: ['tags'],
    }),
    validator('param', v.object({ format: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/tagTypes.:format',
    describeRoute({
      description: 'List of Types',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(TagTypeMarshallerWrappedSchema)) },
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
    validator('param', v.object({ format: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id.:format',
    describeRoute({
      description: 'Information about a specific tag',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(TagMarshallerWrappedSchema)) },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        format: v.string(),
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
          content: { 'application/json': { schema: resolver(v.array(MediaItemWrappedSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        format: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(TagMarshallerWrappedSchema)) },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        format: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id/syndicate.:format',
    describeRoute({
      description: 'MediaItem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        format: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ displayMethod: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/userMediaLists/:id.json',
    describeRoute({
      description: 'Get a specific user media list.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(MediaItemWrappedSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ displayMethod: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
