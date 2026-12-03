import { Type, type Static } from 'typebox'

export const AlternateImageSchema = Type.Object({
  height: Type.Optional(Type.Integer()),
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
  url: Type.Optional(Type.String()),
  width: Type.Optional(Type.Integer()),
})

export type AlternateImage = Static<typeof AlternateImageSchema>

export const MessageSchema = Type.Object({
  errorCode: Type.Optional(Type.String()),
  errorDetail: Type.Optional(Type.String()),
  errorMessage: Type.Optional(Type.String()),
  userMessage: Type.Optional(Type.String()),
})

export type Message = Static<typeof MessageSchema>

export const PaginationSchema = Type.Object({
  count: Type.Optional(Type.Integer()),
  currentUrl: Type.Optional(Type.String()),
  max: Type.Optional(Type.Integer()),
  nextUrl: Type.Optional(Type.String()),
  offset: Type.Optional(Type.Integer()),
  pageNum: Type.Optional(Type.Integer()),
  previousUrl: Type.Optional(Type.String()),
  sort: Type.Optional(Type.String()),
  total: Type.Optional(Type.Integer()),
  totalPages: Type.Optional(Type.Integer()),
})

export type Pagination = Static<typeof PaginationSchema>

export const MetaSchema = Type.Object({
  messages: Type.Optional(Type.Array(MessageSchema)),
  pagination: Type.Optional(PaginationSchema),
  status: Type.Optional(Type.Integer()),
})

export type Meta = Static<typeof MetaSchema>

export const AlternateImageWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(AlternateImageSchema)),
})

export type AlternateImageWrapped = Static<typeof AlternateImageWrappedSchema>

export const SourceSchema = Type.Object({
  acronym: Type.Optional(Type.String()),
  contactEmail: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  largeLogoUrl: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  smallLogoUrl: Type.Optional(Type.String()),
  websiteUrl: Type.Optional(Type.String()),
})

export type Source = Static<typeof SourceSchema>

export const CampaignSchema = Type.Object({
  contactEmail: Type.Optional(Type.String()),
  description: Type.Optional(Type.String()),
  endDate: Type.Optional(Type.String({ format: 'date' })),
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
  source: Type.Optional(SourceSchema),
  startDate: Type.Optional(Type.String({ format: 'date' })),
})

export type Campaign = Static<typeof CampaignSchema>

export const CampaignWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(CampaignSchema)),
})

export type CampaignWrapped = Static<typeof CampaignWrappedSchema>

export const ExtendedAttributeSchema = Type.Object({
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
  value: Type.Optional(Type.String()),
})

export type ExtendedAttribute = Static<typeof ExtendedAttributeSchema>

export const LanguageSchema = Type.Object({
  id: Type.Optional(Type.Integer()),
  isActive: Type.Optional(Type.Boolean()),
  isoCode: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
})

export type Language = Static<typeof LanguageSchema>

export const CollectionSchema = Type.Object({
  campaigns: Type.Optional(Type.Array(CampaignSchema)),
  createdBy: Type.Optional(Type.String()),
  customAttributionUrl: Type.Optional(Type.String()),
  customPreviewUrl: Type.Optional(Type.String()),
  customThumbnailUrl: Type.Optional(Type.String()),
  dateContentAuthored: Type.Optional(Type.String({ format: 'date' })),
  dateContentPublished: Type.Optional(Type.String({ format: 'date' })),
  dateContentReviewed: Type.Optional(Type.String({ format: 'date' })),
  dateContentUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationCaptured: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationVisible: Type.Optional(Type.String({ format: 'date' })),
  description: Type.Optional(Type.String()),
  extendedAttributes: Type.Optional(Type.Array(ExtendedAttributeSchema)),
  externalGuid: Type.Optional(Type.String()),
  foreignSyndicationAPIUrl: Type.Optional(Type.String()),
  hash: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  language: Type.Optional(LanguageSchema),
  mediaType: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  source: Type.Optional(SourceSchema),
  sourceUrl: Type.Optional(Type.String()),
  targetUrl: Type.Optional(Type.String()),
})

export type Collection = Static<typeof CollectionSchema>

export const CollectionWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(CollectionSchema)),
})

export type CollectionWrapped = Static<typeof CollectionWrappedSchema>

export const ExtendedAttributeWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(ExtendedAttributeSchema)),
})

export type ExtendedAttributeWrapped = Static<typeof ExtendedAttributeWrappedSchema>

export const HtmlSchema = Type.Object({
  campaigns: Type.Optional(Type.Array(CampaignSchema)),
  createdBy: Type.Optional(Type.String()),
  customAttributionUrl: Type.Optional(Type.String()),
  customPreviewUrl: Type.Optional(Type.String()),
  customThumbnailUrl: Type.Optional(Type.String()),
  dateContentAuthored: Type.Optional(Type.String({ format: 'date' })),
  dateContentPublished: Type.Optional(Type.String({ format: 'date' })),
  dateContentReviewed: Type.Optional(Type.String({ format: 'date' })),
  dateContentUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationCaptured: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationVisible: Type.Optional(Type.String({ format: 'date' })),
  description: Type.Optional(Type.String()),
  extendedAttributes: Type.Optional(Type.Array(ExtendedAttributeSchema)),
  externalGuid: Type.Optional(Type.String()),
  foreignSyndicationAPIUrl: Type.Optional(Type.String()),
  hash: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  language: Type.Optional(LanguageSchema),
  mediaType: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  source: Type.Optional(SourceSchema),
  sourceUrl: Type.Optional(Type.String()),
  targetUrl: Type.Optional(Type.String()),
})

export type Html = Static<typeof HtmlSchema>

export const HtmlWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(HtmlSchema)),
})

export type HtmlWrapped = Static<typeof HtmlWrappedSchema>

export const ImageSchema = Type.Object({
  campaigns: Type.Optional(Type.Array(CampaignSchema)),
  createdBy: Type.Optional(Type.String()),
  customAttributionUrl: Type.Optional(Type.String()),
  customPreviewUrl: Type.Optional(Type.String()),
  customThumbnailUrl: Type.Optional(Type.String()),
  dateContentAuthored: Type.Optional(Type.String({ format: 'date' })),
  dateContentPublished: Type.Optional(Type.String({ format: 'date' })),
  dateContentReviewed: Type.Optional(Type.String({ format: 'date' })),
  dateContentUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationCaptured: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationVisible: Type.Optional(Type.String({ format: 'date' })),
  description: Type.Optional(Type.String()),
  extendedAttributes: Type.Optional(Type.Array(ExtendedAttributeSchema)),
  externalGuid: Type.Optional(Type.String()),
  foreignSyndicationAPIUrl: Type.Optional(Type.String()),
  hash: Type.Optional(Type.String()),
  height: Type.Optional(Type.Integer()),
  id: Type.Optional(Type.Integer()),
  language: Type.Optional(LanguageSchema),
  mediaType: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  source: Type.Optional(SourceSchema),
  sourceUrl: Type.Optional(Type.String()),
  targetUrl: Type.Optional(Type.String()),
  width: Type.Optional(Type.Integer()),
})

export type Image = Static<typeof ImageSchema>

export const ImageWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(ImageSchema)),
})

export type ImageWrapped = Static<typeof ImageWrappedSchema>

export const InfographicSchema = Type.Object({
  campaigns: Type.Optional(Type.Array(CampaignSchema)),
  createdBy: Type.Optional(Type.String()),
  customAttributionUrl: Type.Optional(Type.String()),
  customPreviewUrl: Type.Optional(Type.String()),
  customThumbnailUrl: Type.Optional(Type.String()),
  dateContentAuthored: Type.Optional(Type.String({ format: 'date' })),
  dateContentPublished: Type.Optional(Type.String({ format: 'date' })),
  dateContentReviewed: Type.Optional(Type.String({ format: 'date' })),
  dateContentUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationCaptured: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationVisible: Type.Optional(Type.String({ format: 'date' })),
  description: Type.Optional(Type.String()),
  extendedAttributes: Type.Optional(Type.Array(ExtendedAttributeSchema)),
  externalGuid: Type.Optional(Type.String()),
  foreignSyndicationAPIUrl: Type.Optional(Type.String()),
  hash: Type.Optional(Type.String()),
  height: Type.Optional(Type.Integer()),
  id: Type.Optional(Type.Integer()),
  language: Type.Optional(LanguageSchema),
  mediaType: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  source: Type.Optional(SourceSchema),
  sourceUrl: Type.Optional(Type.String()),
  targetUrl: Type.Optional(Type.String()),
  width: Type.Optional(Type.Integer()),
})

export type Infographic = Static<typeof InfographicSchema>

export const InfographicWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(InfographicSchema)),
})

export type InfographicWrapped = Static<typeof InfographicWrappedSchema>

export const LanguageWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(LanguageSchema)),
})

export type LanguageWrapped = Static<typeof LanguageWrappedSchema>

export const MediaItemSchema = Type.Object({
  campaigns: Type.Optional(Type.Array(CampaignSchema)),
  createdBy: Type.Optional(Type.String()),
  customAttributionUrl: Type.Optional(Type.String()),
  customPreviewUrl: Type.Optional(Type.String()),
  customThumbnailUrl: Type.Optional(Type.String()),
  dateContentAuthored: Type.Optional(Type.String({ format: 'date' })),
  dateContentPublished: Type.Optional(Type.String({ format: 'date' })),
  dateContentReviewed: Type.Optional(Type.String({ format: 'date' })),
  dateContentUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationCaptured: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationVisible: Type.Optional(Type.String({ format: 'date' })),
  description: Type.Optional(Type.String()),
  extendedAttributes: Type.Optional(Type.Array(ExtendedAttributeSchema)),
  externalGuid: Type.Optional(Type.String()),
  foreignSyndicationAPIUrl: Type.Optional(Type.String()),
  hash: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  language: Type.Optional(LanguageSchema),
  mediaType: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  source: Type.Optional(SourceSchema),
  sourceUrl: Type.Optional(Type.String()),
  targetUrl: Type.Optional(Type.String()),
})

export type MediaItem = Static<typeof MediaItemSchema>

export const MediaItemWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(MediaItemSchema)),
})

export type MediaItemWrapped = Static<typeof MediaItemWrappedSchema>

export const MediaTypeHolderSchema = Type.Object({
  description: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
})

export type MediaTypeHolder = Static<typeof MediaTypeHolderSchema>

export const MediaTypeHolderWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(MediaTypeHolderSchema)),
})

export type MediaTypeHolderWrapped = Static<typeof MediaTypeHolderWrappedSchema>

export const MessageWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(MessageSchema)),
})

export type MessageWrapped = Static<typeof MessageWrappedSchema>

export const MetaWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(MetaSchema)),
})

export type MetaWrapped = Static<typeof MetaWrappedSchema>

export const PDFSchema = Type.Object({
  campaigns: Type.Optional(Type.Array(CampaignSchema)),
  createdBy: Type.Optional(Type.String()),
  customAttributionUrl: Type.Optional(Type.String()),
  customPreviewUrl: Type.Optional(Type.String()),
  customThumbnailUrl: Type.Optional(Type.String()),
  dateContentAuthored: Type.Optional(Type.String({ format: 'date' })),
  dateContentPublished: Type.Optional(Type.String({ format: 'date' })),
  dateContentReviewed: Type.Optional(Type.String({ format: 'date' })),
  dateContentUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationCaptured: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationVisible: Type.Optional(Type.String({ format: 'date' })),
  description: Type.Optional(Type.String()),
  extendedAttributes: Type.Optional(Type.Array(ExtendedAttributeSchema)),
  externalGuid: Type.Optional(Type.String()),
  foreignSyndicationAPIUrl: Type.Optional(Type.String()),
  hash: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  language: Type.Optional(LanguageSchema),
  mediaType: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  source: Type.Optional(SourceSchema),
  sourceUrl: Type.Optional(Type.String()),
  targetUrl: Type.Optional(Type.String()),
})

export type PDF = Static<typeof PDFSchema>

export const PDFWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(PDFSchema)),
})

export type PDFWrapped = Static<typeof PDFWrappedSchema>

export const PaginationWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(PaginationSchema)),
})

export type PaginationWrapped = Static<typeof PaginationWrappedSchema>

export const ResourceWrappedSchema = Type.Any()

export type ResourceWrapped = Static<typeof ResourceWrappedSchema>

export const SourceWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(SourceSchema)),
})

export type SourceWrapped = Static<typeof SourceWrappedSchema>

export const SyndicateMarshallerSchema = Type.Object({
  content: Type.Optional(Type.String()),
  description: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  mediaType: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  sourceUrl: Type.Optional(Type.String()),
})

export type SyndicateMarshaller = Static<typeof SyndicateMarshallerSchema>

export const SyndicateMarshallerWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(SyndicateMarshallerSchema)),
})

export type SyndicateMarshallerWrapped = Static<typeof SyndicateMarshallerWrappedSchema>

export const TagLanguageMarshallerSchema = Type.Object({
  id: Type.Optional(Type.Integer()),
  isActive: Type.Optional(Type.Boolean()),
  isoCode: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
})

export type TagLanguageMarshaller = Static<typeof TagLanguageMarshallerSchema>

export const TagLanguageMarshallerWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(TagLanguageMarshallerSchema)),
})

export type TagLanguageMarshallerWrapped = Static<typeof TagLanguageMarshallerWrappedSchema>

export const TagTypeMarshallerSchema = Type.Object({
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
})

export type TagTypeMarshaller = Static<typeof TagTypeMarshallerSchema>

export const TagMarshallerSchema = Type.Object({
  id: Type.Optional(Type.Integer()),
  language: Type.Optional(TagLanguageMarshallerSchema),
  name: Type.Optional(Type.String()),
  type: Type.Optional(TagTypeMarshallerSchema),
})

export type TagMarshaller = Static<typeof TagMarshallerSchema>

export const TagMarshallerWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(TagMarshallerSchema)),
})

export type TagMarshallerWrapped = Static<typeof TagMarshallerWrappedSchema>

export const TagTypeMarshallerWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(TagTypeMarshallerSchema)),
})

export type TagTypeMarshallerWrapped = Static<typeof TagTypeMarshallerWrappedSchema>

export const TwitterAccountSchema = Type.Any()

export type TwitterAccount = Static<typeof TwitterAccountSchema>

export const TweetSchema = Type.Object({
  account: Type.Optional(TwitterAccountSchema),
  campaigns: Type.Optional(Type.Array(CampaignSchema)),
  createdBy: Type.Optional(Type.String()),
  customAttributionUrl: Type.Optional(Type.String()),
  customPreviewUrl: Type.Optional(Type.String()),
  customThumbnailUrl: Type.Optional(Type.String()),
  dateContentAuthored: Type.Optional(Type.String({ format: 'date' })),
  dateContentPublished: Type.Optional(Type.String({ format: 'date' })),
  dateContentReviewed: Type.Optional(Type.String({ format: 'date' })),
  dateContentUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationCaptured: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationVisible: Type.Optional(Type.String({ format: 'date' })),
  description: Type.Optional(Type.String()),
  extendedAttributes: Type.Optional(Type.Array(ExtendedAttributeSchema)),
  externalGuid: Type.Optional(Type.String()),
  foreignSyndicationAPIUrl: Type.Optional(Type.String()),
  hash: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  language: Type.Optional(LanguageSchema),
  mediaType: Type.Optional(Type.String()),
  mediaUrl: Type.Optional(Type.String()),
  messageText: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  source: Type.Optional(SourceSchema),
  sourceUrl: Type.Optional(Type.String()),
  targetUrl: Type.Optional(Type.String()),
  tweetDate: Type.Optional(Type.String({ format: 'date' })),
  tweetId: Type.Optional(Type.Integer()),
  videoVariantUrl: Type.Optional(Type.String()),
})

export type Tweet = Static<typeof TweetSchema>

export const TweetWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(TweetSchema)),
})

export type TweetWrapped = Static<typeof TweetWrappedSchema>

export const VideoSchema = Type.Object({
  campaigns: Type.Optional(Type.Array(CampaignSchema)),
  createdBy: Type.Optional(Type.String()),
  customAttributionUrl: Type.Optional(Type.String()),
  customPreviewUrl: Type.Optional(Type.String()),
  customThumbnailUrl: Type.Optional(Type.String()),
  dateContentAuthored: Type.Optional(Type.String({ format: 'date' })),
  dateContentPublished: Type.Optional(Type.String({ format: 'date' })),
  dateContentReviewed: Type.Optional(Type.String({ format: 'date' })),
  dateContentUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationCaptured: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationUpdated: Type.Optional(Type.String({ format: 'date' })),
  dateSyndicationVisible: Type.Optional(Type.String({ format: 'date' })),
  description: Type.Optional(Type.String()),
  extendedAttributes: Type.Optional(Type.Array(ExtendedAttributeSchema)),
  externalGuid: Type.Optional(Type.String()),
  foreignSyndicationAPIUrl: Type.Optional(Type.String()),
  hash: Type.Optional(Type.String()),
  id: Type.Optional(Type.Integer()),
  language: Type.Optional(LanguageSchema),
  mediaType: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  source: Type.Optional(SourceSchema),
  sourceUrl: Type.Optional(Type.String()),
  targetUrl: Type.Optional(Type.String()),
})

export type Video = Static<typeof VideoSchema>

export const VideoWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(VideoSchema)),
})

export type VideoWrapped = Static<typeof VideoWrappedSchema>

export const YoutubeMetadataSchema = Type.Object({})

export type YoutubeMetadata = Static<typeof YoutubeMetadataSchema>

export const YoutubeMetadataWrappedSchema = Type.Object({
  callback: Type.Optional(Type.String()),
  meta: Type.Optional(MetaSchema),
  results: Type.Optional(Type.Array(YoutubeMetadataSchema)),
})

export type YoutubeMetadataWrapped = Static<typeof YoutubeMetadataWrappedSchema>

export const TestSchema = Type.Any()

export type Test = Static<typeof TestSchema>
