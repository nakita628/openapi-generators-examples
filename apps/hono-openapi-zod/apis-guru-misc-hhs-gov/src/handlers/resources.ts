import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    validator('query', z.object({ displayMethod: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/languages.json',
    describeRoute({
      description: 'Language Listings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(LanguageWrappedSchema)) } },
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
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(LanguageWrappedSchema)) } },
          description: "Returns the Language identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Language by ID',
      tags: ['languages'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media.json',
    describeRoute({
      description: 'Media Items Listings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MediaItemWrappedSchema)) } },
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
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
        mediaTypes: z.string().exactOptional(),
        name: z.string().exactOptional(),
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nameContains: z.string().exactOptional(),
        descriptionContains: z.string().exactOptional(),
        sourceUrl: z.string().exactOptional(),
        sourceUrlContains: z.string().exactOptional(),
        customThumbnailUrl: z.string().exactOptional(),
        customThumbnailUrlContains: z.string().exactOptional(),
        dateContentAuthored: z.iso.date().exactOptional(),
        dateContentUpdated: z.iso.date().exactOptional(),
        dateContentPublished: z.iso.date().exactOptional(),
        dateContentReviewed: z.iso.date().exactOptional(),
        dateSyndicationCaptured: z.iso.date().exactOptional(),
        dateSyndicationUpdated: z.iso.date().exactOptional(),
        contentAuthoredSinceDate: z.iso.date().exactOptional(),
        contentAuthoredBeforeDate: z.iso.date().exactOptional(),
        contentAuthoredInRange: z.string().exactOptional(),
        contentUpdatedSinceDate: z.iso.date().exactOptional(),
        contentUpdatedBeforeDate: z.iso.date().exactOptional(),
        contentUpdatedInRange: z.string().exactOptional(),
        contentPublishedSinceDate: z.iso.date().exactOptional(),
        contentPublishedBeforeDate: z.iso.date().exactOptional(),
        contentPublishedInRange: z.string().exactOptional(),
        contentReviewedSinceDate: z.iso.date().exactOptional(),
        contentReviewedBeforeDate: z.iso.date().exactOptional(),
        contentReviewedInRange: z.string().exactOptional(),
        syndicationCapturedSinceDate: z.iso.date().exactOptional(),
        syndicationCapturedBeforeDate: z.iso.date().exactOptional(),
        syndicationCapturedInRange: z.string().exactOptional(),
        syndicationUpdatedSinceDate: z.iso.date().exactOptional(),
        syndicationUpdatedBeforeDate: z.iso.date().exactOptional(),
        syndicationUpdatedInRange: z.string().exactOptional(),
        syndicationVisibleSinceDate: z.iso.date().exactOptional(),
        syndicationVisibleBeforeDate: z.iso.date().exactOptional(),
        syndicationVisibleInRange: z.iso.date().exactOptional(),
        languageId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        languageName: z.string().exactOptional(),
        languageIsoCode: z.string().exactOptional(),
        hash: z.string().exactOptional(),
        hashContains: z.string().exactOptional(),
        sourceId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sourceName: z.string().exactOptional(),
        sourceNameContains: z.string().exactOptional(),
        sourceAcronym: z.string().exactOptional(),
        sourceAcronymContains: z.string().exactOptional(),
        tagIds: z.string().exactOptional(),
        restrictToSet: z.string().exactOptional(),
        createdBy: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(MediaItemSchema)) } },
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
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(MediaItemWrappedSchema)) } },
          description: 'Returns the list of MediaItems with the highest ratings.',
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems by popularity',
      tags: ['media'],
    }),
    validator('param', z.object({ format: z.string() })),
    validator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(MediaItemWrappedSchema)) } },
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
      z.object({
        q: z.string(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(MediaItemWrappedSchema)) } },
          description: "Returns the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItem by ID',
      tags: ['media'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/content',
    describeRoute({
      description: 'The actual media content (html, image, etc...)',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description:
            "Returns the raw content (html, image, etc...) for the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get content for MediaItem',
      tags: ['media'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ calledByBuild: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/embed.json',
    describeRoute({
      description:
        'Get the javascript or iframe embed code for this item (to embed it on a web page).',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description:
            "Returns the javascript or iframe embed code for the MediaItem identified by 'id'.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get embed code for MediaItem',
      tags: ['media'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        flavor: z.string().exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        iframeName: z.string().exactOptional(),
        excludeJquery: z.stringbool().default(false).exactOptional(),
        excludeDiv: z.stringbool().default(false).exactOptional(),
        divId: z.string().exactOptional(),
        displayMethod: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description:
            "Returns the JPG preview, where applicable, for the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Tag by ID',
      tags: ['media'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/relatedMedia.:format',
    describeRoute({
      description: 'Get the media related to the current media item.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MediaItemWrappedSchema)) } },
          description:
            "Returns the list of MediaItems related to the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get related MediaItems by ID',
      tags: ['media'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    validator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    validator(
      'query',
      z.object({
        cssClass: z.string().default('syndicate').exactOptional(),
        stripStyles: z.stringbool().default(false).exactOptional(),
        stripScripts: z.stringbool().default(false).exactOptional(),
        stripImages: z.stringbool().default(false).exactOptional(),
        stripBreaks: z.stringbool().default(false).exactOptional(),
        stripClasses: z.stringbool().default(false).exactOptional(),
        'font-size': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        imageFloat: z.string().exactOptional(),
        imageMargin: z.string().exactOptional(),
        autoplay: z.stringbool().default(true).exactOptional(),
        rel: z.stringbool().default(false).exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description:
            "Returns the JPG thumbnail, where applicable, for the MediaItem identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get JPG thumbnail for MediaItem',
      tags: ['media'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
                z.object({
                  callback: z.string().exactOptional(),
                  meta: MetaSchema.exactOptional(),
                  results: z.array(YoutubeMetadataSchema).exactOptional(),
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/mediaTypes.:format',
    describeRoute({
      description: 'Information about media types',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(MediaTypeHolderWrappedSchema)) },
          },
          description: 'Returns the list of available MediaTypes.',
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaTypes',
      tags: ['mediaTypes'],
    }),
    validator('param', z.object({ format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources.json',
    describeRoute({
      description: 'Source Listings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SourceWrappedSchema)) } },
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
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(SourceWrappedSchema)) } },
          description: "Returns the Source identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Source by ID',
      tags: ['sources'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources/:id/syndicate.:format',
    describeRoute({
      description: 'MediaItem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MediaItemWrappedSchema)) } },
          description:
            "Renders the list of MediaItems associated with the Source identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems for Source',
      tags: ['sources'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    validator('query', z.object({ displayMethod: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags.:format',
    describeRoute({
      description: 'List of Tags',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TagMarshallerWrappedSchema)) },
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
    validator('param', z.object({ format: z.string() })),
    validator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        nameContains: z.string().exactOptional(),
        mediaId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        typeId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        typeName: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.array(TagLanguageMarshallerWrappedSchema)) },
          },
          description: 'Returns the list of TagLanguages',
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get TagLanguages',
      tags: ['tags'],
    }),
    validator('param', z.object({ format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/tagTypes.:format',
    describeRoute({
      description: 'List of Types',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TagTypeMarshallerWrappedSchema)) },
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
    validator('param', z.object({ format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id.:format',
    describeRoute({
      description: 'Information about a specific tag',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TagMarshallerWrappedSchema)) },
          },
          description: "Returns the Tag identified by the 'id' in the specified 'format'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Tag by ID',
      tags: ['tags'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id/media.:format',
    describeRoute({
      description: 'MediaItem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MediaItemWrappedSchema)) } },
          description:
            "Returns the list of MediaItems associated with the Tag identified by the 'id'.",
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems for Tag',
      tags: ['tags'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    validator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(TagMarshallerWrappedSchema)) },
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
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    validator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description:
            "Renders the list of MediaItems associated with the Tag identified by the 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get MediaItems for Tag',
      tags: ['tags'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    validator('query', z.object({ displayMethod: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/userMediaLists/:id.json',
    describeRoute({
      description: 'Get a specific user media list.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MediaItemWrappedSchema)) } },
          description: "Get a specific user media list by 'id'.",
        },
        '400': { description: 'Invalid ID' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get UserMediaList by ID',
      tags: ['userMediaLists'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ displayMethod: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
