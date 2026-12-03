import * as z from 'zod'

export const AlternateImageSchema = z
  .object({
    height: z.int32().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    url: z.string().exactOptional(),
    width: z.int32().exactOptional(),
  })
  .meta({ ref: 'AlternateImage' })

export type AlternateImage = z.infer<typeof AlternateImageSchema>

export const MessageSchema = z
  .object({
    errorCode: z.string().exactOptional(),
    errorDetail: z.string().exactOptional(),
    errorMessage: z.string().exactOptional(),
    userMessage: z.string().exactOptional(),
  })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const PaginationSchema = z
  .object({
    count: z.int().exactOptional(),
    currentUrl: z.string().exactOptional(),
    max: z.int().exactOptional(),
    nextUrl: z.string().exactOptional(),
    offset: z.int().exactOptional(),
    pageNum: z.int().exactOptional(),
    previousUrl: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    total: z.int().exactOptional(),
    totalPages: z.int().exactOptional(),
  })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const MetaSchema = z
  .object({
    messages: z.array(MessageSchema).exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    status: z.int().exactOptional(),
  })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const AlternateImageWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(AlternateImageSchema).exactOptional(),
  })
  .meta({ ref: 'AlternateImageWrapped' })

export type AlternateImageWrapped = z.infer<typeof AlternateImageWrappedSchema>

export const SourceSchema = z
  .object({
    acronym: z.string().exactOptional(),
    contactEmail: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    largeLogoUrl: z.string().exactOptional(),
    name: z.string().exactOptional(),
    smallLogoUrl: z.string().exactOptional(),
    websiteUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const CampaignSchema = z
  .object({
    contactEmail: z.string().exactOptional(),
    description: z.string().exactOptional(),
    endDate: z.iso.date().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    startDate: z.iso.date().exactOptional(),
  })
  .meta({ ref: 'Campaign' })

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(CampaignSchema).exactOptional(),
  })
  .meta({ ref: 'CampaignWrapped' })

export type CampaignWrapped = z.infer<typeof CampaignWrappedSchema>

export const ExtendedAttributeSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'ExtendedAttribute' })

export type ExtendedAttribute = z.infer<typeof ExtendedAttributeSchema>

export const LanguageSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    isActive: z.boolean().exactOptional(),
    isoCode: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const CollectionSchema = z
  .object({
    campaigns: z.array(CampaignSchema).exactOptional(),
    createdBy: z.string().exactOptional(),
    customAttributionUrl: z.string().exactOptional(),
    customPreviewUrl: z.string().exactOptional(),
    customThumbnailUrl: z.string().exactOptional(),
    dateContentAuthored: z.iso.date().exactOptional(),
    dateContentPublished: z.iso.date().exactOptional(),
    dateContentReviewed: z.iso.date().exactOptional(),
    dateContentUpdated: z.iso.date().exactOptional(),
    dateSyndicationCaptured: z.iso.date().exactOptional(),
    dateSyndicationUpdated: z.iso.date().exactOptional(),
    dateSyndicationVisible: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
    externalGuid: z.string().exactOptional(),
    foreignSyndicationAPIUrl: z.string().exactOptional(),
    hash: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    language: LanguageSchema.exactOptional(),
    mediaType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    sourceUrl: z.string().exactOptional(),
    targetUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'Collection' })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(CollectionSchema).exactOptional(),
  })
  .meta({ ref: 'CollectionWrapped' })

export type CollectionWrapped = z.infer<typeof CollectionWrappedSchema>

export const ExtendedAttributeWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(ExtendedAttributeSchema).exactOptional(),
  })
  .meta({ ref: 'ExtendedAttributeWrapped' })

export type ExtendedAttributeWrapped = z.infer<typeof ExtendedAttributeWrappedSchema>

export const HtmlSchema = z
  .object({
    campaigns: z.array(CampaignSchema).exactOptional(),
    createdBy: z.string().exactOptional(),
    customAttributionUrl: z.string().exactOptional(),
    customPreviewUrl: z.string().exactOptional(),
    customThumbnailUrl: z.string().exactOptional(),
    dateContentAuthored: z.iso.date().exactOptional(),
    dateContentPublished: z.iso.date().exactOptional(),
    dateContentReviewed: z.iso.date().exactOptional(),
    dateContentUpdated: z.iso.date().exactOptional(),
    dateSyndicationCaptured: z.iso.date().exactOptional(),
    dateSyndicationUpdated: z.iso.date().exactOptional(),
    dateSyndicationVisible: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
    externalGuid: z.string().exactOptional(),
    foreignSyndicationAPIUrl: z.string().exactOptional(),
    hash: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    language: LanguageSchema.exactOptional(),
    mediaType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    sourceUrl: z.string().exactOptional(),
    targetUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'Html' })

export type Html = z.infer<typeof HtmlSchema>

export const HtmlWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(HtmlSchema).exactOptional(),
  })
  .meta({ ref: 'HtmlWrapped' })

export type HtmlWrapped = z.infer<typeof HtmlWrappedSchema>

export const ImageSchema = z
  .object({
    campaigns: z.array(CampaignSchema).exactOptional(),
    createdBy: z.string().exactOptional(),
    customAttributionUrl: z.string().exactOptional(),
    customPreviewUrl: z.string().exactOptional(),
    customThumbnailUrl: z.string().exactOptional(),
    dateContentAuthored: z.iso.date().exactOptional(),
    dateContentPublished: z.iso.date().exactOptional(),
    dateContentReviewed: z.iso.date().exactOptional(),
    dateContentUpdated: z.iso.date().exactOptional(),
    dateSyndicationCaptured: z.iso.date().exactOptional(),
    dateSyndicationUpdated: z.iso.date().exactOptional(),
    dateSyndicationVisible: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
    externalGuid: z.string().exactOptional(),
    foreignSyndicationAPIUrl: z.string().exactOptional(),
    hash: z.string().exactOptional(),
    height: z.int32().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    language: LanguageSchema.exactOptional(),
    mediaType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    sourceUrl: z.string().exactOptional(),
    targetUrl: z.string().exactOptional(),
    width: z.int32().exactOptional(),
  })
  .meta({ ref: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const ImageWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(ImageSchema).exactOptional(),
  })
  .meta({ ref: 'ImageWrapped' })

export type ImageWrapped = z.infer<typeof ImageWrappedSchema>

export const InfographicSchema = z
  .object({
    campaigns: z.array(CampaignSchema).exactOptional(),
    createdBy: z.string().exactOptional(),
    customAttributionUrl: z.string().exactOptional(),
    customPreviewUrl: z.string().exactOptional(),
    customThumbnailUrl: z.string().exactOptional(),
    dateContentAuthored: z.iso.date().exactOptional(),
    dateContentPublished: z.iso.date().exactOptional(),
    dateContentReviewed: z.iso.date().exactOptional(),
    dateContentUpdated: z.iso.date().exactOptional(),
    dateSyndicationCaptured: z.iso.date().exactOptional(),
    dateSyndicationUpdated: z.iso.date().exactOptional(),
    dateSyndicationVisible: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
    externalGuid: z.string().exactOptional(),
    foreignSyndicationAPIUrl: z.string().exactOptional(),
    hash: z.string().exactOptional(),
    height: z.int32().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    language: LanguageSchema.exactOptional(),
    mediaType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    sourceUrl: z.string().exactOptional(),
    targetUrl: z.string().exactOptional(),
    width: z.int32().exactOptional(),
  })
  .meta({ ref: 'Infographic' })

export type Infographic = z.infer<typeof InfographicSchema>

export const InfographicWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(InfographicSchema).exactOptional(),
  })
  .meta({ ref: 'InfographicWrapped' })

export type InfographicWrapped = z.infer<typeof InfographicWrappedSchema>

export const LanguageWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(LanguageSchema).exactOptional(),
  })
  .meta({ ref: 'LanguageWrapped' })

export type LanguageWrapped = z.infer<typeof LanguageWrappedSchema>

export const MediaItemSchema = z
  .object({
    campaigns: z.array(CampaignSchema).exactOptional(),
    createdBy: z.string().exactOptional(),
    customAttributionUrl: z.string().exactOptional(),
    customPreviewUrl: z.string().exactOptional(),
    customThumbnailUrl: z.string().exactOptional(),
    dateContentAuthored: z.iso.date().exactOptional(),
    dateContentPublished: z.iso.date().exactOptional(),
    dateContentReviewed: z.iso.date().exactOptional(),
    dateContentUpdated: z.iso.date().exactOptional(),
    dateSyndicationCaptured: z.iso.date().exactOptional(),
    dateSyndicationUpdated: z.iso.date().exactOptional(),
    dateSyndicationVisible: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
    externalGuid: z.string().exactOptional(),
    foreignSyndicationAPIUrl: z.string().exactOptional(),
    hash: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    language: LanguageSchema.exactOptional(),
    mediaType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    sourceUrl: z.string().exactOptional(),
    targetUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'MediaItem' })

export type MediaItem = z.infer<typeof MediaItemSchema>

export const MediaItemWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(MediaItemSchema).exactOptional(),
  })
  .meta({ ref: 'MediaItemWrapped' })

export type MediaItemWrapped = z.infer<typeof MediaItemWrappedSchema>

export const MediaTypeHolderSchema = z
  .object({ description: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'MediaTypeHolder' })

export type MediaTypeHolder = z.infer<typeof MediaTypeHolderSchema>

export const MediaTypeHolderWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(MediaTypeHolderSchema).exactOptional(),
  })
  .meta({ ref: 'MediaTypeHolderWrapped' })

export type MediaTypeHolderWrapped = z.infer<typeof MediaTypeHolderWrappedSchema>

export const MessageWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(MessageSchema).exactOptional(),
  })
  .meta({ ref: 'MessageWrapped' })

export type MessageWrapped = z.infer<typeof MessageWrappedSchema>

export const MetaWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(MetaSchema).exactOptional(),
  })
  .meta({ ref: 'MetaWrapped' })

export type MetaWrapped = z.infer<typeof MetaWrappedSchema>

export const PDFSchema = z
  .object({
    campaigns: z.array(CampaignSchema).exactOptional(),
    createdBy: z.string().exactOptional(),
    customAttributionUrl: z.string().exactOptional(),
    customPreviewUrl: z.string().exactOptional(),
    customThumbnailUrl: z.string().exactOptional(),
    dateContentAuthored: z.iso.date().exactOptional(),
    dateContentPublished: z.iso.date().exactOptional(),
    dateContentReviewed: z.iso.date().exactOptional(),
    dateContentUpdated: z.iso.date().exactOptional(),
    dateSyndicationCaptured: z.iso.date().exactOptional(),
    dateSyndicationUpdated: z.iso.date().exactOptional(),
    dateSyndicationVisible: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
    externalGuid: z.string().exactOptional(),
    foreignSyndicationAPIUrl: z.string().exactOptional(),
    hash: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    language: LanguageSchema.exactOptional(),
    mediaType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    sourceUrl: z.string().exactOptional(),
    targetUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'PDF' })

export type PDF = z.infer<typeof PDFSchema>

export const PDFWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(PDFSchema).exactOptional(),
  })
  .meta({ ref: 'PDFWrapped' })

export type PDFWrapped = z.infer<typeof PDFWrappedSchema>

export const PaginationWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(PaginationSchema).exactOptional(),
  })
  .meta({ ref: 'PaginationWrapped' })

export type PaginationWrapped = z.infer<typeof PaginationWrappedSchema>

export const ResourceWrappedSchema = z.any().meta({ ref: 'ResourceWrapped' })

export type ResourceWrapped = z.infer<typeof ResourceWrappedSchema>

export const SourceWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(SourceSchema).exactOptional(),
  })
  .meta({ ref: 'SourceWrapped' })

export type SourceWrapped = z.infer<typeof SourceWrappedSchema>

export const SyndicateMarshallerSchema = z
  .object({
    content: z.string().exactOptional(),
    description: z.string().exactOptional(),
    id: z.int().exactOptional(),
    mediaType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    sourceUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'SyndicateMarshaller' })

export type SyndicateMarshaller = z.infer<typeof SyndicateMarshallerSchema>

export const SyndicateMarshallerWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(SyndicateMarshallerSchema).exactOptional(),
  })
  .meta({ ref: 'SyndicateMarshallerWrapped' })

export type SyndicateMarshallerWrapped = z.infer<typeof SyndicateMarshallerWrappedSchema>

export const TagLanguageMarshallerSchema = z
  .object({
    id: z.int().exactOptional(),
    isActive: z.boolean().exactOptional(),
    isoCode: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'TagLanguageMarshaller' })

export type TagLanguageMarshaller = z.infer<typeof TagLanguageMarshallerSchema>

export const TagLanguageMarshallerWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(TagLanguageMarshallerSchema).exactOptional(),
  })
  .meta({ ref: 'TagLanguageMarshallerWrapped' })

export type TagLanguageMarshallerWrapped = z.infer<typeof TagLanguageMarshallerWrappedSchema>

export const TagTypeMarshallerSchema = z
  .object({ id: z.int().exactOptional(), name: z.string().exactOptional() })
  .meta({ ref: 'TagTypeMarshaller' })

export type TagTypeMarshaller = z.infer<typeof TagTypeMarshallerSchema>

export const TagMarshallerSchema = z
  .object({
    id: z.int().exactOptional(),
    language: TagLanguageMarshallerSchema.exactOptional(),
    name: z.string().exactOptional(),
    type: TagTypeMarshallerSchema.exactOptional(),
  })
  .meta({ ref: 'TagMarshaller' })

export type TagMarshaller = z.infer<typeof TagMarshallerSchema>

export const TagMarshallerWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(TagMarshallerSchema).exactOptional(),
  })
  .meta({ ref: 'TagMarshallerWrapped' })

export type TagMarshallerWrapped = z.infer<typeof TagMarshallerWrappedSchema>

export const TagTypeMarshallerWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(TagTypeMarshallerSchema).exactOptional(),
  })
  .meta({ ref: 'TagTypeMarshallerWrapped' })

export type TagTypeMarshallerWrapped = z.infer<typeof TagTypeMarshallerWrappedSchema>

export const TwitterAccountSchema = z.any().meta({ ref: 'TwitterAccount' })

export type TwitterAccount = z.infer<typeof TwitterAccountSchema>

export const TweetSchema = z
  .object({
    account: TwitterAccountSchema.exactOptional(),
    campaigns: z.array(CampaignSchema).exactOptional(),
    createdBy: z.string().exactOptional(),
    customAttributionUrl: z.string().exactOptional(),
    customPreviewUrl: z.string().exactOptional(),
    customThumbnailUrl: z.string().exactOptional(),
    dateContentAuthored: z.iso.date().exactOptional(),
    dateContentPublished: z.iso.date().exactOptional(),
    dateContentReviewed: z.iso.date().exactOptional(),
    dateContentUpdated: z.iso.date().exactOptional(),
    dateSyndicationCaptured: z.iso.date().exactOptional(),
    dateSyndicationUpdated: z.iso.date().exactOptional(),
    dateSyndicationVisible: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
    externalGuid: z.string().exactOptional(),
    foreignSyndicationAPIUrl: z.string().exactOptional(),
    hash: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    language: LanguageSchema.exactOptional(),
    mediaType: z.string().exactOptional(),
    mediaUrl: z.string().exactOptional(),
    messageText: z.string().exactOptional(),
    name: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    sourceUrl: z.string().exactOptional(),
    targetUrl: z.string().exactOptional(),
    tweetDate: z.iso.date().exactOptional(),
    tweetId: z.int32().exactOptional(),
    videoVariantUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'Tweet' })

export type Tweet = z.infer<typeof TweetSchema>

export const TweetWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(TweetSchema).exactOptional(),
  })
  .meta({ ref: 'TweetWrapped' })

export type TweetWrapped = z.infer<typeof TweetWrappedSchema>

export const VideoSchema = z
  .object({
    campaigns: z.array(CampaignSchema).exactOptional(),
    createdBy: z.string().exactOptional(),
    customAttributionUrl: z.string().exactOptional(),
    customPreviewUrl: z.string().exactOptional(),
    customThumbnailUrl: z.string().exactOptional(),
    dateContentAuthored: z.iso.date().exactOptional(),
    dateContentPublished: z.iso.date().exactOptional(),
    dateContentReviewed: z.iso.date().exactOptional(),
    dateContentUpdated: z.iso.date().exactOptional(),
    dateSyndicationCaptured: z.iso.date().exactOptional(),
    dateSyndicationUpdated: z.iso.date().exactOptional(),
    dateSyndicationVisible: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    extendedAttributes: z.array(ExtendedAttributeSchema).exactOptional(),
    externalGuid: z.string().exactOptional(),
    foreignSyndicationAPIUrl: z.string().exactOptional(),
    hash: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    language: LanguageSchema.exactOptional(),
    mediaType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    source: SourceSchema.exactOptional(),
    sourceUrl: z.string().exactOptional(),
    targetUrl: z.string().exactOptional(),
  })
  .meta({ ref: 'Video' })

export type Video = z.infer<typeof VideoSchema>

export const VideoWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(VideoSchema).exactOptional(),
  })
  .meta({ ref: 'VideoWrapped' })

export type VideoWrapped = z.infer<typeof VideoWrappedSchema>

export const YoutubeMetadataSchema = z.object({}).meta({ ref: 'YoutubeMetadata' })

export type YoutubeMetadata = z.infer<typeof YoutubeMetadataSchema>

export const YoutubeMetadataWrappedSchema = z
  .object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(YoutubeMetadataSchema).exactOptional(),
  })
  .meta({ ref: 'YoutubeMetadataWrapped' })

export type YoutubeMetadataWrapped = z.infer<typeof YoutubeMetadataWrappedSchema>

export const TestSchema = z.any().meta({ ref: 'test' })

export type Test = z.infer<typeof TestSchema>
