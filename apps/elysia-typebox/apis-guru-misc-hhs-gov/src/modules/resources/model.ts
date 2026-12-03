import { t, type UnwrapSchema } from 'elysia'
import {
  LanguageWrappedSchema,
  MediaItemSchema,
  MediaItemWrappedSchema,
  MediaTypeHolderWrappedSchema,
  MetaSchema,
  SourceWrappedSchema,
  TagLanguageMarshallerWrappedSchema,
  TagMarshallerWrappedSchema,
  TagTypeMarshallerWrappedSchema,
  YoutubeMetadataSchema,
} from '../../components/schemas'

export const ResourcesModel = {
  getResourcesCampaignsJsonQuery: t.Object({
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
  }),
  getResourcesCampaignsByIdMediaJsonParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getResourcesCampaignsByIdMediaJsonQuery: t.Object({
    sort: t.Optional(t.String()),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getResourcesCampaignsByIdSyndicateByFormatParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    format: t.String(),
  }),
  getResourcesCampaignsByIdSyndicateByFormatQuery: t.Object({
    displayMethod: t.Optional(t.String()),
  }),
  getResourcesLanguagesJsonQuery: t.Object({
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
  }),
  getResourcesLanguagesJsonResponse200: t.Array(LanguageWrappedSchema, {
    title: 'ArrayOfLanguages',
  }),
  getResourcesMediaJsonQuery: t.Object({
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    order: t.Optional(t.String()),
    mediaTypes: t.Optional(t.String()),
    name: t.Optional(t.String()),
    collectionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    nameContains: t.Optional(t.String()),
    descriptionContains: t.Optional(t.String()),
    sourceUrl: t.Optional(t.String()),
    sourceUrlContains: t.Optional(t.String()),
    customThumbnailUrl: t.Optional(t.String()),
    customThumbnailUrlContains: t.Optional(t.String()),
    dateContentAuthored: t.Optional(t.Date()),
    dateContentUpdated: t.Optional(t.Date()),
    dateContentPublished: t.Optional(t.Date()),
    dateContentReviewed: t.Optional(t.Date()),
    dateSyndicationCaptured: t.Optional(t.Date()),
    dateSyndicationUpdated: t.Optional(t.Date()),
    contentAuthoredSinceDate: t.Optional(t.Date()),
    contentAuthoredBeforeDate: t.Optional(t.Date()),
    contentAuthoredInRange: t.Optional(t.String()),
    contentUpdatedSinceDate: t.Optional(t.Date()),
    contentUpdatedBeforeDate: t.Optional(t.Date()),
    contentUpdatedInRange: t.Optional(t.String()),
    contentPublishedSinceDate: t.Optional(t.Date()),
    contentPublishedBeforeDate: t.Optional(t.Date()),
    contentPublishedInRange: t.Optional(t.String()),
    contentReviewedSinceDate: t.Optional(t.Date()),
    contentReviewedBeforeDate: t.Optional(t.Date()),
    contentReviewedInRange: t.Optional(t.String()),
    syndicationCapturedSinceDate: t.Optional(t.Date()),
    syndicationCapturedBeforeDate: t.Optional(t.Date()),
    syndicationCapturedInRange: t.Optional(t.String()),
    syndicationUpdatedSinceDate: t.Optional(t.Date()),
    syndicationUpdatedBeforeDate: t.Optional(t.Date()),
    syndicationUpdatedInRange: t.Optional(t.String()),
    syndicationVisibleSinceDate: t.Optional(t.Date()),
    syndicationVisibleBeforeDate: t.Optional(t.Date()),
    syndicationVisibleInRange: t.Optional(t.Date()),
    languageId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    languageName: t.Optional(t.String()),
    languageIsoCode: t.Optional(t.String()),
    hash: t.Optional(t.String()),
    hashContains: t.Optional(t.String()),
    sourceId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    sourceName: t.Optional(t.String()),
    sourceNameContains: t.Optional(t.String()),
    sourceAcronym: t.Optional(t.String()),
    sourceAcronymContains: t.Optional(t.String()),
    tagIds: t.Optional(t.String()),
    restrictToSet: t.Optional(t.String()),
    createdBy: t.Optional(t.String()),
  }),
  getResourcesMediaJsonResponse200: t.Array(MediaItemWrappedSchema, { title: 'ArrayOfMediaItems' }),
  getResourcesMediaFeaturedJsonQuery: t.Object({
    sort: t.Optional(t.String()),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getResourcesMediaFeaturedJsonResponse200: t.Array(MediaItemSchema, {
    title: 'ArrayOfMediaItems',
  }),
  getResourcesMediaMostPopularMediaByFormatParams: t.Object({ format: t.String() }),
  getResourcesMediaMostPopularMediaByFormatQuery: t.Object({
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getResourcesMediaMostPopularMediaByFormatResponse200: t.Array(MediaItemWrappedSchema, {
    title: 'ArrayOfMediaItems',
  }),
  getResourcesMediaSearchResultsJsonQuery: t.Object({
    q: t.String(),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getResourcesMediaSearchResultsJsonResponse200: t.Array(MediaItemWrappedSchema, {
    title: 'ArrayOfMediaItems',
  }),
  getResourcesMediaByIdContentParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getResourcesMediaByIdContentQuery: t.Object({
    calledByBuild: t.Optional(t.Boolean({ format: '' })),
  }),
  getResourcesMediaByIdContentResponse200: t.String(),
  getResourcesMediaByIdEmbedJsonParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getResourcesMediaByIdEmbedJsonQuery: t.Object({
    flavor: t.Optional(t.String()),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    iframeName: t.Optional(t.String()),
    excludeJquery: t.Optional(t.Boolean({ format: '', default: false })),
    excludeDiv: t.Optional(t.Boolean({ format: '', default: false })),
    divId: t.Optional(t.String()),
    displayMethod: t.Optional(t.String()),
  }),
  getResourcesMediaByIdEmbedJsonResponse200: t.String(),
  getResourcesMediaByIdPreviewJpgParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getResourcesMediaByIdPreviewJpgResponse200: t.Object({}),
  getResourcesMediaByIdRelatedMediaByFormatParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    format: t.String(),
  }),
  getResourcesMediaByIdRelatedMediaByFormatQuery: t.Object({
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
  }),
  getResourcesMediaByIdRelatedMediaByFormatResponse200: t.Array(MediaItemWrappedSchema, {
    title: 'ArrayOfMediaItems',
  }),
  getResourcesMediaByIdSyndicateByFormatParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    format: t.String(),
  }),
  getResourcesMediaByIdSyndicateByFormatQuery: t.Object({
    cssClass: t.Optional(t.String({ default: 'syndicate' })),
    stripStyles: t.Optional(t.Boolean({ format: '', default: false })),
    stripScripts: t.Optional(t.Boolean({ format: '', default: false })),
    stripImages: t.Optional(t.Boolean({ format: '', default: false })),
    stripBreaks: t.Optional(t.Boolean({ format: '', default: false })),
    stripClasses: t.Optional(t.Boolean({ format: '', default: false })),
    'font-size': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    imageFloat: t.Optional(t.String()),
    imageMargin: t.Optional(t.String()),
    autoplay: t.Optional(t.Boolean({ format: '', default: true })),
    rel: t.Optional(t.Boolean({ format: '', default: false })),
  }),
  getResourcesMediaByIdThumbnailJpgParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getResourcesMediaByIdThumbnailJpgResponse200: t.Object({}),
  getResourcesMediaByIdYoutubeMetaDataJsonParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getResourcesMediaByIdYoutubeMetaDataJsonResponse200: t.Object({
    callback: t.Optional(t.String()),
    meta: t.Optional(MetaSchema),
    results: t.Optional(t.Array(YoutubeMetadataSchema)),
  }),
  getResourcesMediaTypesByFormatParams: t.Object({ format: t.String() }),
  getResourcesMediaTypesByFormatResponse200: t.Array(MediaTypeHolderWrappedSchema, {
    title: 'ArrayOfMediaTypes',
  }),
  getResourcesSourcesJsonQuery: t.Object({
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
  }),
  getResourcesSourcesJsonResponse200: t.Array(SourceWrappedSchema, { title: 'ArrayOfSources' }),
  getResourcesSourcesByIdSyndicateByFormatParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    format: t.String(),
  }),
  getResourcesSourcesByIdSyndicateByFormatQuery: t.Object({
    displayMethod: t.Optional(t.String()),
  }),
  getResourcesSourcesByIdSyndicateByFormatResponse200: t.Array(MediaItemWrappedSchema, {
    title: 'ArrayOfSyndicatedItems',
  }),
  getResourcesTagsByFormatParams: t.Object({ format: t.String() }),
  getResourcesTagsByFormatQuery: t.Object({
    sort: t.Optional(t.String()),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.String()),
    nameContains: t.Optional(t.String()),
    mediaId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    typeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    typeName: t.Optional(t.String()),
  }),
  getResourcesTagsByFormatResponse200: t.Array(TagMarshallerWrappedSchema, {
    title: 'ArrayOfTags',
  }),
  getResourcesTagsTagLanguagesByFormatParams: t.Object({ format: t.String() }),
  getResourcesTagsTagLanguagesByFormatResponse200: t.Array(TagLanguageMarshallerWrappedSchema, {
    title: 'ArrayOfTagLanguages',
  }),
  getResourcesTagsTagTypesByFormatParams: t.Object({ format: t.String() }),
  getResourcesTagsTagTypesByFormatResponse200: t.Array(TagTypeMarshallerWrappedSchema, {
    title: 'ArrayOfTagTypes',
  }),
  getResourcesTagsByIdMediaByFormatParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    format: t.String(),
  }),
  getResourcesTagsByIdMediaByFormatQuery: t.Object({
    sort: t.Optional(t.String()),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getResourcesTagsByIdMediaByFormatResponse200: t.Array(MediaItemWrappedSchema, {
    title: 'ArrayOfMediaItems',
  }),
  getResourcesTagsByIdRelatedByFormatParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    format: t.String(),
  }),
  getResourcesTagsByIdRelatedByFormatQuery: t.Object({
    sort: t.Optional(t.String()),
    max: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getResourcesTagsByIdRelatedByFormatResponse200: t.Array(TagMarshallerWrappedSchema, {
    title: 'ArrayOfTags',
  }),
  getResourcesTagsByIdSyndicateByFormatParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    format: t.String(),
  }),
  getResourcesTagsByIdSyndicateByFormatQuery: t.Object({ displayMethod: t.Optional(t.String()) }),
  getResourcesTagsByIdSyndicateByFormatResponse200: t.String(),
} as const

export type ResourcesModel = {
  [k in keyof typeof ResourcesModel]: UnwrapSchema<(typeof ResourcesModel)[k]>
}
