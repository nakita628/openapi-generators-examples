import { t } from 'elysia'

export const AlternateImageSchema = t.Object({
  height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  url: t.Optional(t.String()),
  width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const MessageSchema = t.Object({
  errorCode: t.Optional(t.String()),
  errorDetail: t.Optional(t.String()),
  errorMessage: t.Optional(t.String()),
  userMessage: t.Optional(t.String()),
})

export const PaginationSchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  currentUrl: t.Optional(t.String()),
  max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  nextUrl: t.Optional(t.String()),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pageNum: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  previousUrl: t.Optional(t.String()),
  sort: t.Optional(t.String()),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MetaSchema = t.Object({
  messages: t.Optional(t.Array(MessageSchema)),
  pagination: t.Optional(PaginationSchema),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AlternateImageWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(AlternateImageSchema)),
})

export const SourceSchema = t.Object({
  acronym: t.Optional(t.String()),
  contactEmail: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  largeLogoUrl: t.Optional(t.String()),
  name: t.Optional(t.String()),
  smallLogoUrl: t.Optional(t.String()),
  websiteUrl: t.Optional(t.String()),
})

export const CampaignSchema = t.Object({
  contactEmail: t.Optional(t.String()),
  description: t.Optional(t.String()),
  endDate: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  source: t.Optional(SourceSchema),
  startDate: t.Optional(t.Date()),
})

export const CampaignWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(CampaignSchema)),
})

export const ExtendedAttributeSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const LanguageSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  isActive: t.Optional(t.Boolean()),
  isoCode: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const CollectionSchema = t.Object({
  campaigns: t.Optional(t.Array(CampaignSchema)),
  createdBy: t.Optional(t.String()),
  customAttributionUrl: t.Optional(t.String()),
  customPreviewUrl: t.Optional(t.String()),
  customThumbnailUrl: t.Optional(t.String()),
  dateContentAuthored: t.Optional(t.Date()),
  dateContentPublished: t.Optional(t.Date()),
  dateContentReviewed: t.Optional(t.Date()),
  dateContentUpdated: t.Optional(t.Date()),
  dateSyndicationCaptured: t.Optional(t.Date()),
  dateSyndicationUpdated: t.Optional(t.Date()),
  dateSyndicationVisible: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  extendedAttributes: t.Optional(t.Array(ExtendedAttributeSchema)),
  externalGuid: t.Optional(t.String()),
  foreignSyndicationAPIUrl: t.Optional(t.String()),
  hash: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language: t.Optional(LanguageSchema),
  mediaType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  source: t.Optional(SourceSchema),
  sourceUrl: t.Optional(t.String()),
  targetUrl: t.Optional(t.String()),
})

export const CollectionWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(CollectionSchema)),
})

export const ExtendedAttributeWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(ExtendedAttributeSchema)),
})

export const HtmlSchema = t.Object({
  campaigns: t.Optional(t.Array(CampaignSchema)),
  createdBy: t.Optional(t.String()),
  customAttributionUrl: t.Optional(t.String()),
  customPreviewUrl: t.Optional(t.String()),
  customThumbnailUrl: t.Optional(t.String()),
  dateContentAuthored: t.Optional(t.Date()),
  dateContentPublished: t.Optional(t.Date()),
  dateContentReviewed: t.Optional(t.Date()),
  dateContentUpdated: t.Optional(t.Date()),
  dateSyndicationCaptured: t.Optional(t.Date()),
  dateSyndicationUpdated: t.Optional(t.Date()),
  dateSyndicationVisible: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  extendedAttributes: t.Optional(t.Array(ExtendedAttributeSchema)),
  externalGuid: t.Optional(t.String()),
  foreignSyndicationAPIUrl: t.Optional(t.String()),
  hash: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language: t.Optional(LanguageSchema),
  mediaType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  source: t.Optional(SourceSchema),
  sourceUrl: t.Optional(t.String()),
  targetUrl: t.Optional(t.String()),
})

export const HtmlWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(HtmlSchema)),
})

export const ImageSchema = t.Object({
  campaigns: t.Optional(t.Array(CampaignSchema)),
  createdBy: t.Optional(t.String()),
  customAttributionUrl: t.Optional(t.String()),
  customPreviewUrl: t.Optional(t.String()),
  customThumbnailUrl: t.Optional(t.String()),
  dateContentAuthored: t.Optional(t.Date()),
  dateContentPublished: t.Optional(t.Date()),
  dateContentReviewed: t.Optional(t.Date()),
  dateContentUpdated: t.Optional(t.Date()),
  dateSyndicationCaptured: t.Optional(t.Date()),
  dateSyndicationUpdated: t.Optional(t.Date()),
  dateSyndicationVisible: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  extendedAttributes: t.Optional(t.Array(ExtendedAttributeSchema)),
  externalGuid: t.Optional(t.String()),
  foreignSyndicationAPIUrl: t.Optional(t.String()),
  hash: t.Optional(t.String()),
  height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language: t.Optional(LanguageSchema),
  mediaType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  source: t.Optional(SourceSchema),
  sourceUrl: t.Optional(t.String()),
  targetUrl: t.Optional(t.String()),
  width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ImageWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(ImageSchema)),
})

export const InfographicSchema = t.Object({
  campaigns: t.Optional(t.Array(CampaignSchema)),
  createdBy: t.Optional(t.String()),
  customAttributionUrl: t.Optional(t.String()),
  customPreviewUrl: t.Optional(t.String()),
  customThumbnailUrl: t.Optional(t.String()),
  dateContentAuthored: t.Optional(t.Date()),
  dateContentPublished: t.Optional(t.Date()),
  dateContentReviewed: t.Optional(t.Date()),
  dateContentUpdated: t.Optional(t.Date()),
  dateSyndicationCaptured: t.Optional(t.Date()),
  dateSyndicationUpdated: t.Optional(t.Date()),
  dateSyndicationVisible: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  extendedAttributes: t.Optional(t.Array(ExtendedAttributeSchema)),
  externalGuid: t.Optional(t.String()),
  foreignSyndicationAPIUrl: t.Optional(t.String()),
  hash: t.Optional(t.String()),
  height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language: t.Optional(LanguageSchema),
  mediaType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  source: t.Optional(SourceSchema),
  sourceUrl: t.Optional(t.String()),
  targetUrl: t.Optional(t.String()),
  width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const InfographicWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(InfographicSchema)),
})

export const LanguageWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(LanguageSchema)),
})

export const MediaItemSchema = t.Object({
  campaigns: t.Optional(t.Array(CampaignSchema)),
  createdBy: t.Optional(t.String()),
  customAttributionUrl: t.Optional(t.String()),
  customPreviewUrl: t.Optional(t.String()),
  customThumbnailUrl: t.Optional(t.String()),
  dateContentAuthored: t.Optional(t.Date()),
  dateContentPublished: t.Optional(t.Date()),
  dateContentReviewed: t.Optional(t.Date()),
  dateContentUpdated: t.Optional(t.Date()),
  dateSyndicationCaptured: t.Optional(t.Date()),
  dateSyndicationUpdated: t.Optional(t.Date()),
  dateSyndicationVisible: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  extendedAttributes: t.Optional(t.Array(ExtendedAttributeSchema)),
  externalGuid: t.Optional(t.String()),
  foreignSyndicationAPIUrl: t.Optional(t.String()),
  hash: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language: t.Optional(LanguageSchema),
  mediaType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  source: t.Optional(SourceSchema),
  sourceUrl: t.Optional(t.String()),
  targetUrl: t.Optional(t.String()),
})

export const MediaItemWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(MediaItemSchema)),
})

export const MediaTypeHolderSchema = t.Object({
  description: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const MediaTypeHolderWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(MediaTypeHolderSchema)),
})

export const MessageWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(MessageSchema)),
})

export const MetaWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(MetaSchema)),
})

export const PDFSchema = t.Object({
  campaigns: t.Optional(t.Array(CampaignSchema)),
  createdBy: t.Optional(t.String()),
  customAttributionUrl: t.Optional(t.String()),
  customPreviewUrl: t.Optional(t.String()),
  customThumbnailUrl: t.Optional(t.String()),
  dateContentAuthored: t.Optional(t.Date()),
  dateContentPublished: t.Optional(t.Date()),
  dateContentReviewed: t.Optional(t.Date()),
  dateContentUpdated: t.Optional(t.Date()),
  dateSyndicationCaptured: t.Optional(t.Date()),
  dateSyndicationUpdated: t.Optional(t.Date()),
  dateSyndicationVisible: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  extendedAttributes: t.Optional(t.Array(ExtendedAttributeSchema)),
  externalGuid: t.Optional(t.String()),
  foreignSyndicationAPIUrl: t.Optional(t.String()),
  hash: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language: t.Optional(LanguageSchema),
  mediaType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  source: t.Optional(SourceSchema),
  sourceUrl: t.Optional(t.String()),
  targetUrl: t.Optional(t.String()),
})

export const PDFWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(PDFSchema)),
})

export const PaginationWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(PaginationSchema)),
})

export const ResourceWrappedSchema = t.Unknown()

export const SourceWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(SourceSchema)),
})

export const SyndicateMarshallerSchema = t.Object({
  content: t.Optional(t.String()),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  mediaType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  sourceUrl: t.Optional(t.String()),
})

export const SyndicateMarshallerWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(SyndicateMarshallerSchema)),
})

export const TagLanguageMarshallerSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  isActive: t.Optional(t.Boolean()),
  isoCode: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const TagLanguageMarshallerWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(TagLanguageMarshallerSchema)),
})

export const TagTypeMarshallerSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const TagMarshallerSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  language: t.Optional(TagLanguageMarshallerSchema),
  name: t.Optional(t.String()),
  type: t.Optional(TagTypeMarshallerSchema),
})

export const TagMarshallerWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(TagMarshallerSchema)),
})

export const TagTypeMarshallerWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(TagTypeMarshallerSchema)),
})

export const TwitterAccountSchema = t.Unknown()

export const TweetSchema = t.Object({
  account: t.Optional(TwitterAccountSchema),
  campaigns: t.Optional(t.Array(CampaignSchema)),
  createdBy: t.Optional(t.String()),
  customAttributionUrl: t.Optional(t.String()),
  customPreviewUrl: t.Optional(t.String()),
  customThumbnailUrl: t.Optional(t.String()),
  dateContentAuthored: t.Optional(t.Date()),
  dateContentPublished: t.Optional(t.Date()),
  dateContentReviewed: t.Optional(t.Date()),
  dateContentUpdated: t.Optional(t.Date()),
  dateSyndicationCaptured: t.Optional(t.Date()),
  dateSyndicationUpdated: t.Optional(t.Date()),
  dateSyndicationVisible: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  extendedAttributes: t.Optional(t.Array(ExtendedAttributeSchema)),
  externalGuid: t.Optional(t.String()),
  foreignSyndicationAPIUrl: t.Optional(t.String()),
  hash: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language: t.Optional(LanguageSchema),
  mediaType: t.Optional(t.String()),
  mediaUrl: t.Optional(t.String()),
  messageText: t.Optional(t.String()),
  name: t.Optional(t.String()),
  source: t.Optional(SourceSchema),
  sourceUrl: t.Optional(t.String()),
  targetUrl: t.Optional(t.String()),
  tweetDate: t.Optional(t.Date()),
  tweetId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  videoVariantUrl: t.Optional(t.String()),
})

export const TweetWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(TweetSchema)),
})

export const VideoSchema = t.Object({
  campaigns: t.Optional(t.Array(CampaignSchema)),
  createdBy: t.Optional(t.String()),
  customAttributionUrl: t.Optional(t.String()),
  customPreviewUrl: t.Optional(t.String()),
  customThumbnailUrl: t.Optional(t.String()),
  dateContentAuthored: t.Optional(t.Date()),
  dateContentPublished: t.Optional(t.Date()),
  dateContentReviewed: t.Optional(t.Date()),
  dateContentUpdated: t.Optional(t.Date()),
  dateSyndicationCaptured: t.Optional(t.Date()),
  dateSyndicationUpdated: t.Optional(t.Date()),
  dateSyndicationVisible: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  extendedAttributes: t.Optional(t.Array(ExtendedAttributeSchema)),
  externalGuid: t.Optional(t.String()),
  foreignSyndicationAPIUrl: t.Optional(t.String()),
  hash: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language: t.Optional(LanguageSchema),
  mediaType: t.Optional(t.String()),
  name: t.Optional(t.String()),
  source: t.Optional(SourceSchema),
  sourceUrl: t.Optional(t.String()),
  targetUrl: t.Optional(t.String()),
})

export const VideoWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(VideoSchema)),
})

export const YoutubeMetadataSchema = t.Object({})

export const YoutubeMetadataWrappedSchema = t.Object({
  callback: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
  results: t.Optional(t.Array(YoutubeMetadataSchema)),
})

export const TestSchema = t.Unknown()
