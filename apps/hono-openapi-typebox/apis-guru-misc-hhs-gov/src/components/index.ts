import { Type, type Static } from 'typebox'

export const AlternateImageSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    width: Type.Optional(Type.Integer()),
  },
  { ref: 'AlternateImage' },
)

export type AlternateImage = Static<typeof AlternateImageSchema>

export const MessageSchema = Type.Object(
  {
    errorCode: Type.Optional(Type.String()),
    errorDetail: Type.Optional(Type.String()),
    errorMessage: Type.Optional(Type.String()),
    userMessage: Type.Optional(Type.String()),
  },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const PaginationSchema = Type.Object(
  {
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
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const MetaSchema = Type.Object(
  {
    messages: Type.Optional(Type.Array(MessageSchema)),
    pagination: Type.Optional(PaginationSchema),
    status: Type.Optional(Type.Integer()),
  },
  { ref: 'Meta' },
)

export type Meta = Static<typeof MetaSchema>

export const AlternateImageWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(AlternateImageSchema)),
  },
  { ref: 'AlternateImageWrapped' },
)

export type AlternateImageWrapped = Static<typeof AlternateImageWrappedSchema>

export const SourceSchema = Type.Object(
  {
    acronym: Type.Optional(Type.String()),
    contactEmail: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    largeLogoUrl: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    smallLogoUrl: Type.Optional(Type.String()),
    websiteUrl: Type.Optional(Type.String()),
  },
  { ref: 'Source' },
)

export type Source = Static<typeof SourceSchema>

export const CampaignSchema = Type.Object(
  {
    contactEmail: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    endDate: Type.Optional(Type.String({ format: 'date' })),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    source: Type.Optional(SourceSchema),
    startDate: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'Campaign' },
)

export type Campaign = Static<typeof CampaignSchema>

export const CampaignWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(CampaignSchema)),
  },
  { ref: 'CampaignWrapped' },
)

export type CampaignWrapped = Static<typeof CampaignWrappedSchema>

export const ExtendedAttributeSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'ExtendedAttribute' },
)

export type ExtendedAttribute = Static<typeof ExtendedAttributeSchema>

export const LanguageSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    isActive: Type.Optional(Type.Boolean()),
    isoCode: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Language' },
)

export type Language = Static<typeof LanguageSchema>

export const CollectionSchema = Type.Object(
  {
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
  },
  { ref: 'Collection' },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(CollectionSchema)),
  },
  { ref: 'CollectionWrapped' },
)

export type CollectionWrapped = Static<typeof CollectionWrappedSchema>

export const ExtendedAttributeWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(ExtendedAttributeSchema)),
  },
  { ref: 'ExtendedAttributeWrapped' },
)

export type ExtendedAttributeWrapped = Static<typeof ExtendedAttributeWrappedSchema>

export const HtmlSchema = Type.Object(
  {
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
  },
  { ref: 'Html' },
)

export type Html = Static<typeof HtmlSchema>

export const HtmlWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(HtmlSchema)),
  },
  { ref: 'HtmlWrapped' },
)

export type HtmlWrapped = Static<typeof HtmlWrappedSchema>

export const ImageSchema = Type.Object(
  {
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
  },
  { ref: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const ImageWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(ImageSchema)),
  },
  { ref: 'ImageWrapped' },
)

export type ImageWrapped = Static<typeof ImageWrappedSchema>

export const InfographicSchema = Type.Object(
  {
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
  },
  { ref: 'Infographic' },
)

export type Infographic = Static<typeof InfographicSchema>

export const InfographicWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(InfographicSchema)),
  },
  { ref: 'InfographicWrapped' },
)

export type InfographicWrapped = Static<typeof InfographicWrappedSchema>

export const LanguageWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(LanguageSchema)),
  },
  { ref: 'LanguageWrapped' },
)

export type LanguageWrapped = Static<typeof LanguageWrappedSchema>

export const MediaItemSchema = Type.Object(
  {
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
  },
  { ref: 'MediaItem' },
)

export type MediaItem = Static<typeof MediaItemSchema>

export const MediaItemWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(MediaItemSchema)),
  },
  { ref: 'MediaItemWrapped' },
)

export type MediaItemWrapped = Static<typeof MediaItemWrappedSchema>

export const MediaTypeHolderSchema = Type.Object(
  { description: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'MediaTypeHolder' },
)

export type MediaTypeHolder = Static<typeof MediaTypeHolderSchema>

export const MediaTypeHolderWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(MediaTypeHolderSchema)),
  },
  { ref: 'MediaTypeHolderWrapped' },
)

export type MediaTypeHolderWrapped = Static<typeof MediaTypeHolderWrappedSchema>

export const MessageWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(MessageSchema)),
  },
  { ref: 'MessageWrapped' },
)

export type MessageWrapped = Static<typeof MessageWrappedSchema>

export const MetaWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(MetaSchema)),
  },
  { ref: 'MetaWrapped' },
)

export type MetaWrapped = Static<typeof MetaWrappedSchema>

export const PDFSchema = Type.Object(
  {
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
  },
  { ref: 'PDF' },
)

export type PDF = Static<typeof PDFSchema>

export const PDFWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(PDFSchema)),
  },
  { ref: 'PDFWrapped' },
)

export type PDFWrapped = Static<typeof PDFWrappedSchema>

export const PaginationWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(PaginationSchema)),
  },
  { ref: 'PaginationWrapped' },
)

export type PaginationWrapped = Static<typeof PaginationWrappedSchema>

export const ResourceWrappedSchema = Type.Any({ ref: 'ResourceWrapped' })

export type ResourceWrapped = Static<typeof ResourceWrappedSchema>

export const SourceWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(SourceSchema)),
  },
  { ref: 'SourceWrapped' },
)

export type SourceWrapped = Static<typeof SourceWrappedSchema>

export const SyndicateMarshallerSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    mediaType: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    sourceUrl: Type.Optional(Type.String()),
  },
  { ref: 'SyndicateMarshaller' },
)

export type SyndicateMarshaller = Static<typeof SyndicateMarshallerSchema>

export const SyndicateMarshallerWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(SyndicateMarshallerSchema)),
  },
  { ref: 'SyndicateMarshallerWrapped' },
)

export type SyndicateMarshallerWrapped = Static<typeof SyndicateMarshallerWrappedSchema>

export const TagLanguageMarshallerSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    isActive: Type.Optional(Type.Boolean()),
    isoCode: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'TagLanguageMarshaller' },
)

export type TagLanguageMarshaller = Static<typeof TagLanguageMarshallerSchema>

export const TagLanguageMarshallerWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(TagLanguageMarshallerSchema)),
  },
  { ref: 'TagLanguageMarshallerWrapped' },
)

export type TagLanguageMarshallerWrapped = Static<typeof TagLanguageMarshallerWrappedSchema>

export const TagTypeMarshallerSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'TagTypeMarshaller' },
)

export type TagTypeMarshaller = Static<typeof TagTypeMarshallerSchema>

export const TagMarshallerSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    language: Type.Optional(TagLanguageMarshallerSchema),
    name: Type.Optional(Type.String()),
    type: Type.Optional(TagTypeMarshallerSchema),
  },
  { ref: 'TagMarshaller' },
)

export type TagMarshaller = Static<typeof TagMarshallerSchema>

export const TagMarshallerWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(TagMarshallerSchema)),
  },
  { ref: 'TagMarshallerWrapped' },
)

export type TagMarshallerWrapped = Static<typeof TagMarshallerWrappedSchema>

export const TagTypeMarshallerWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(TagTypeMarshallerSchema)),
  },
  { ref: 'TagTypeMarshallerWrapped' },
)

export type TagTypeMarshallerWrapped = Static<typeof TagTypeMarshallerWrappedSchema>

export const TwitterAccountSchema = Type.Any({ ref: 'TwitterAccount' })

export type TwitterAccount = Static<typeof TwitterAccountSchema>

export const TweetSchema = Type.Object(
  {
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
  },
  { ref: 'Tweet' },
)

export type Tweet = Static<typeof TweetSchema>

export const TweetWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(TweetSchema)),
  },
  { ref: 'TweetWrapped' },
)

export type TweetWrapped = Static<typeof TweetWrappedSchema>

export const VideoSchema = Type.Object(
  {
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
  },
  { ref: 'Video' },
)

export type Video = Static<typeof VideoSchema>

export const VideoWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(VideoSchema)),
  },
  { ref: 'VideoWrapped' },
)

export type VideoWrapped = Static<typeof VideoWrappedSchema>

export const YoutubeMetadataSchema = Type.Object({}, { ref: 'YoutubeMetadata' })

export type YoutubeMetadata = Static<typeof YoutubeMetadataSchema>

export const YoutubeMetadataWrappedSchema = Type.Object(
  {
    callback: Type.Optional(Type.String()),
    meta: Type.Optional(MetaSchema),
    results: Type.Optional(Type.Array(YoutubeMetadataSchema)),
  },
  { ref: 'YoutubeMetadataWrapped' },
)

export type YoutubeMetadataWrapped = Static<typeof YoutubeMetadataWrappedSchema>

export const TestSchema = Type.Any({ ref: 'test' })

export type Test = Static<typeof TestSchema>
