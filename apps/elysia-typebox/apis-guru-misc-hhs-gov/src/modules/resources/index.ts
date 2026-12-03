import { Elysia, t } from 'elysia'
import {
  CampaignSchema,
  CampaignWrappedSchema,
  ExtendedAttributeSchema,
  LanguageSchema,
  LanguageWrappedSchema,
  MediaItemSchema,
  MediaItemWrappedSchema,
  MediaTypeHolderSchema,
  MediaTypeHolderWrappedSchema,
  MessageSchema,
  MetaSchema,
  PaginationSchema,
  SourceSchema,
  SourceWrappedSchema,
  SyndicateMarshallerSchema,
  SyndicateMarshallerWrappedSchema,
  TagLanguageMarshallerSchema,
  TagLanguageMarshallerWrappedSchema,
  TagMarshallerSchema,
  TagMarshallerWrappedSchema,
  TagTypeMarshallerSchema,
  TagTypeMarshallerWrappedSchema,
  YoutubeMetadataSchema,
} from '../../components/schemas'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .model({
    Campaign: CampaignSchema,
    CampaignWrapped: CampaignWrappedSchema,
    ExtendedAttribute: ExtendedAttributeSchema,
    Language: LanguageSchema,
    LanguageWrapped: LanguageWrappedSchema,
    MediaItem: MediaItemSchema,
    MediaItemWrapped: MediaItemWrappedSchema,
    MediaTypeHolder: MediaTypeHolderSchema,
    MediaTypeHolderWrapped: MediaTypeHolderWrappedSchema,
    Message: MessageSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    Source: SourceSchema,
    SourceWrapped: SourceWrappedSchema,
    SyndicateMarshaller: SyndicateMarshallerSchema,
    SyndicateMarshallerWrapped: SyndicateMarshallerWrappedSchema,
    TagLanguageMarshaller: TagLanguageMarshallerSchema,
    TagLanguageMarshallerWrapped: TagLanguageMarshallerWrappedSchema,
    TagMarshaller: TagMarshallerSchema,
    TagMarshallerWrapped: TagMarshallerWrappedSchema,
    TagTypeMarshaller: TagTypeMarshallerSchema,
    TagTypeMarshallerWrapped: TagTypeMarshallerWrappedSchema,
    YoutubeMetadata: YoutubeMetadataSchema,
  })
  .get('/resources/campaigns.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.getResourcesCampaignsJsonQuery,
    response: { 200: 'CampaignWrapped', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaigns'],
      summary: 'Get Campaigns',
      description: 'Media Listings for a specific campaign',
      operationId: 'getResourcesCampaigns.json',
    },
  })
  .get('/resources/campaigns/:id/media.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesCampaignsByIdMediaJsonParams,
    query: ResourcesModel.getResourcesCampaignsByIdMediaJsonQuery,
    response: { 200: 'MediaItemWrapped', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaigns'],
      summary: 'Get MediaItems by Campaign ID',
      description: 'Campaign Listings',
      operationId: 'getResourcesCampaignsByIdMedia.json',
    },
  })
  .get('/resources/campaigns/:id/syndicate.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesCampaignsByIdSyndicateByFormatParams,
    query: ResourcesModel.getResourcesCampaignsByIdSyndicateByFormatQuery,
    response: { 200: 'SyndicateMarshallerWrapped', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['campaigns'],
      summary: 'Get MediaItems for Campaign',
      description: 'MediaItem',
      operationId: 'getResourcesCampaignsByIdSyndicate.ByFormat',
    },
  })
  .get('/resources/languages.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.getResourcesLanguagesJsonQuery,
    response: {
      200: ResourcesModel.getResourcesLanguagesJsonResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['languages'],
      summary: 'Get Languages',
      description: 'Language Listings',
      operationId: 'getResourcesLanguages.json',
    },
  })
  .get('/resources/media.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.getResourcesMediaJsonQuery,
    response: {
      200: ResourcesModel.getResourcesMediaJsonResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get MediaItems',
      description: 'Media Items Listings',
      operationId: 'getResourcesMedia.json',
    },
  })
  .get('/resources/media/featured.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.getResourcesMediaFeaturedJsonQuery,
    response: {
      200: ResourcesModel.getResourcesMediaFeaturedJsonResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get the list of featured content in the syndication system',
      description: 'Get the list of featured content in the syndication system',
      operationId: 'getResourcesMediaFeatured.json',
    },
  })
  .get('/resources/media/mostPopularMedia.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesMediaMostPopularMediaByFormatParams,
    query: ResourcesModel.getResourcesMediaMostPopularMediaByFormatQuery,
    response: {
      200: ResourcesModel.getResourcesMediaMostPopularMediaByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get MediaItems by popularity',
      description: 'Get the media with the highest ratings.',
      operationId: 'getResourcesMediaMostPopularMedia.ByFormat',
    },
  })
  .get('/resources/media/searchResults.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.getResourcesMediaSearchResultsJsonQuery,
    response: {
      200: ResourcesModel.getResourcesMediaSearchResultsJsonResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get MediaItems by search query',
      description: 'Full search',
      operationId: 'getResourcesMediaSearchResults.json',
    },
  })
  .get('/resources/media/:id/content', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesMediaByIdContentParams,
    query: ResourcesModel.getResourcesMediaByIdContentQuery,
    response: {
      200: ResourcesModel.getResourcesMediaByIdContentResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get content for MediaItem',
      description: 'The actual media content (html, image, etc...)',
      operationId: 'getResourcesMediaByIdContent',
    },
  })
  .get('/resources/media/:id/embed.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesMediaByIdEmbedJsonParams,
    query: ResourcesModel.getResourcesMediaByIdEmbedJsonQuery,
    response: {
      200: ResourcesModel.getResourcesMediaByIdEmbedJsonResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get embed code for MediaItem',
      description:
        'Get the javascript or iframe embed code for this item (to embed it on a web page).',
      operationId: 'getResourcesMediaByIdEmbed.json',
    },
  })
  .get('/resources/media/:id/preview.jpg', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesMediaByIdPreviewJpgParams,
    response: {
      200: ResourcesModel.getResourcesMediaByIdPreviewJpgResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get Tag by ID',
      description: 'Get the jpg preview of the content item where applicable.',
      operationId: 'getResourcesMediaByIdPreview.jpg',
    },
  })
  .get('/resources/media/:id/relatedMedia.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesMediaByIdRelatedMediaByFormatParams,
    query: ResourcesModel.getResourcesMediaByIdRelatedMediaByFormatQuery,
    response: {
      200: ResourcesModel.getResourcesMediaByIdRelatedMediaByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get related MediaItems by ID',
      description: 'Get the media related to the current media item.',
      operationId: 'getResourcesMediaByIdRelatedMedia.ByFormat',
    },
  })
  .get('/resources/media/:id/syndicate.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesMediaByIdSyndicateByFormatParams,
    query: ResourcesModel.getResourcesMediaByIdSyndicateByFormatQuery,
    response: { 200: 'SyndicateMarshallerWrapped', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['media'],
      summary: 'Get syndicated content for MediaItem',
      description: 'Get syndicated content.',
      operationId: 'getResourcesMediaByIdSyndicate.ByFormat',
    },
  })
  .get('/resources/media/:id/thumbnail.jpg', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesMediaByIdThumbnailJpgParams,
    response: {
      200: ResourcesModel.getResourcesMediaByIdThumbnailJpgResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get JPG thumbnail for MediaItem',
      description: 'Get the jpg thumbnail of the content item where applicable.',
      operationId: 'getResourcesMediaByIdThumbnail.jpg',
    },
  })
  .get('/resources/media/:id/youtubeMetaData.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesMediaByIdYoutubeMetaDataJsonParams,
    response: {
      200: ResourcesModel.getResourcesMediaByIdYoutubeMetaDataJsonResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['media'],
      summary: 'Get Youtube metadata for MediaItem',
      description: 'Youtube meta-data for a video item.',
      operationId: 'getResourcesMediaByIdYoutubeMetaData.json',
    },
  })
  .get('/resources/mediaTypes.:format', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesMediaTypesByFormatParams,
    response: {
      200: ResourcesModel.getResourcesMediaTypesByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['mediaTypes'],
      summary: 'Get MediaTypes',
      description: 'Information about media types',
      operationId: 'getResourcesMediaTypes.ByFormat',
    },
  })
  .get('/resources/sources.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.getResourcesSourcesJsonQuery,
    response: {
      200: ResourcesModel.getResourcesSourcesJsonResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['sources'],
      summary: 'Get Sources',
      description: 'Source Listings',
      operationId: 'getResourcesSources.json',
    },
  })
  .get('/resources/sources/:id/syndicate.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesSourcesByIdSyndicateByFormatParams,
    query: ResourcesModel.getResourcesSourcesByIdSyndicateByFormatQuery,
    response: {
      200: ResourcesModel.getResourcesSourcesByIdSyndicateByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['sources'],
      summary: 'Get MediaItems for Source',
      description: 'MediaItem',
      operationId: 'getResourcesSourcesByIdSyndicate.ByFormat',
    },
  })
  .get('/resources/tags.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesTagsByFormatParams,
    query: ResourcesModel.getResourcesTagsByFormatQuery,
    response: {
      200: ResourcesModel.getResourcesTagsByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['tags'],
      summary: 'Get Tags',
      description: 'List of Tags',
      operationId: 'getResourcesTags.ByFormat',
    },
  })
  .get('/resources/tags/tagLanguages.:format', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesTagsTagLanguagesByFormatParams,
    response: {
      200: ResourcesModel.getResourcesTagsTagLanguagesByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['tags'],
      summary: 'Get TagLanguages',
      description: 'List of Tag Languages',
      operationId: 'getResourcesTagsTagLanguages.ByFormat',
    },
  })
  .get('/resources/tags/tagTypes.:format', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesTagsTagTypesByFormatParams,
    response: {
      200: ResourcesModel.getResourcesTagsTagTypesByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['tags'],
      summary: 'Get MediaItems for Tag',
      description: 'List of Types',
      operationId: 'getResourcesTagsTagTypes.ByFormat',
    },
  })
  .get('/resources/tags/:id/media.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesTagsByIdMediaByFormatParams,
    query: ResourcesModel.getResourcesTagsByIdMediaByFormatQuery,
    response: {
      200: ResourcesModel.getResourcesTagsByIdMediaByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['tags'],
      summary: 'Get MediaItems for Tag',
      description: 'MediaItem',
      operationId: 'getResourcesTagsByIdMedia.ByFormat',
    },
  })
  .get('/resources/tags/:id/related.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesTagsByIdRelatedByFormatParams,
    query: ResourcesModel.getResourcesTagsByIdRelatedByFormatQuery,
    response: {
      200: ResourcesModel.getResourcesTagsByIdRelatedByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['tags'],
      summary: 'Get related Tags by ID',
      description: 'Information about related tags to a specific tag',
      operationId: 'getResourcesTagsByIdRelated.ByFormat',
    },
  })
  .get('/resources/tags/:id/syndicate.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.getResourcesTagsByIdSyndicateByFormatParams,
    query: ResourcesModel.getResourcesTagsByIdSyndicateByFormatQuery,
    response: {
      200: ResourcesModel.getResourcesTagsByIdSyndicateByFormatResponse200,
      400: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['tags'],
      summary: 'Get MediaItems for Tag',
      description: 'MediaItem',
      operationId: 'getResourcesTagsByIdSyndicate.ByFormat',
    },
  })
