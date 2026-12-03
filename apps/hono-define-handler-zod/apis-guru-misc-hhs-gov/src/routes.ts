import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlternateImageSchema = z.object({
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

export type AlternateImage = z.infer<typeof AlternateImageSchema>

export const MessageSchema = z.object({
  errorCode: z.string().exactOptional(),
  errorDetail: z.string().exactOptional(),
  errorMessage: z.string().exactOptional(),
  userMessage: z.string().exactOptional(),
})

export type Message = z.infer<typeof MessageSchema>

export const PaginationSchema = z.object({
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

export type Pagination = z.infer<typeof PaginationSchema>

export const MetaSchema = z.object({
  messages: z.array(MessageSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  status: z.int().exactOptional(),
})

export type Meta = z.infer<typeof MetaSchema>

export const AlternateImageWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(AlternateImageSchema).exactOptional(),
})

export type AlternateImageWrapped = z.infer<typeof AlternateImageWrappedSchema>

export const SourceSchema = z.object({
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

export type Source = z.infer<typeof SourceSchema>

export const CampaignSchema = z.object({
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

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(CampaignSchema).exactOptional(),
})

export type CampaignWrapped = z.infer<typeof CampaignWrappedSchema>

export const ExtendedAttributeSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type ExtendedAttribute = z.infer<typeof ExtendedAttributeSchema>

export const LanguageSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isActive: z.boolean().exactOptional(),
  isoCode: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type Language = z.infer<typeof LanguageSchema>

export const CollectionSchema = z.object({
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

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(CollectionSchema).exactOptional(),
})

export type CollectionWrapped = z.infer<typeof CollectionWrappedSchema>

export const ExtendedAttributeWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(ExtendedAttributeSchema).exactOptional(),
})

export type ExtendedAttributeWrapped = z.infer<typeof ExtendedAttributeWrappedSchema>

export const HtmlSchema = z.object({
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

export type Html = z.infer<typeof HtmlSchema>

export const HtmlWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(HtmlSchema).exactOptional(),
})

export type HtmlWrapped = z.infer<typeof HtmlWrappedSchema>

export const ImageSchema = z.object({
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

export type Image = z.infer<typeof ImageSchema>

export const ImageWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(ImageSchema).exactOptional(),
})

export type ImageWrapped = z.infer<typeof ImageWrappedSchema>

export const InfographicSchema = z.object({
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

export type Infographic = z.infer<typeof InfographicSchema>

export const InfographicWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(InfographicSchema).exactOptional(),
})

export type InfographicWrapped = z.infer<typeof InfographicWrappedSchema>

export const LanguageWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(LanguageSchema).exactOptional(),
})

export type LanguageWrapped = z.infer<typeof LanguageWrappedSchema>

export const MediaItemSchema = z.object({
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

export type MediaItem = z.infer<typeof MediaItemSchema>

export const MediaItemWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(MediaItemSchema).exactOptional(),
})

export type MediaItemWrapped = z.infer<typeof MediaItemWrappedSchema>

export const MediaTypeHolderSchema = z.object({
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type MediaTypeHolder = z.infer<typeof MediaTypeHolderSchema>

export const MediaTypeHolderWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(MediaTypeHolderSchema).exactOptional(),
})

export type MediaTypeHolderWrapped = z.infer<typeof MediaTypeHolderWrappedSchema>

export const MessageWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(MessageSchema).exactOptional(),
})

export type MessageWrapped = z.infer<typeof MessageWrappedSchema>

export const MetaWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(MetaSchema).exactOptional(),
})

export type MetaWrapped = z.infer<typeof MetaWrappedSchema>

export const PDFSchema = z.object({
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

export type PDF = z.infer<typeof PDFSchema>

export const PDFWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(PDFSchema).exactOptional(),
})

export type PDFWrapped = z.infer<typeof PDFWrappedSchema>

export const PaginationWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(PaginationSchema).exactOptional(),
})

export type PaginationWrapped = z.infer<typeof PaginationWrappedSchema>

export const ResourceWrappedSchema = z.any()

export type ResourceWrapped = z.infer<typeof ResourceWrappedSchema>

export const SourceWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(SourceSchema).exactOptional(),
})

export type SourceWrapped = z.infer<typeof SourceWrappedSchema>

export const SyndicateMarshallerSchema = z.object({
  content: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z.int().exactOptional(),
  mediaType: z.string().exactOptional(),
  name: z.string().exactOptional(),
  sourceUrl: z.string().exactOptional(),
})

export type SyndicateMarshaller = z.infer<typeof SyndicateMarshallerSchema>

export const SyndicateMarshallerWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(SyndicateMarshallerSchema).exactOptional(),
})

export type SyndicateMarshallerWrapped = z.infer<typeof SyndicateMarshallerWrappedSchema>

export const TagLanguageMarshallerSchema = z.object({
  id: z.int().exactOptional(),
  isActive: z.boolean().exactOptional(),
  isoCode: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type TagLanguageMarshaller = z.infer<typeof TagLanguageMarshallerSchema>

export const TagLanguageMarshallerWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(TagLanguageMarshallerSchema).exactOptional(),
})

export type TagLanguageMarshallerWrapped = z.infer<typeof TagLanguageMarshallerWrappedSchema>

export const TagTypeMarshallerSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().exactOptional(),
})

export type TagTypeMarshaller = z.infer<typeof TagTypeMarshallerSchema>

export const TagMarshallerSchema = z.object({
  id: z.int().exactOptional(),
  language: TagLanguageMarshallerSchema.exactOptional(),
  name: z.string().exactOptional(),
  type: TagTypeMarshallerSchema.exactOptional(),
})

export type TagMarshaller = z.infer<typeof TagMarshallerSchema>

export const TagMarshallerWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(TagMarshallerSchema).exactOptional(),
})

export type TagMarshallerWrapped = z.infer<typeof TagMarshallerWrappedSchema>

export const TagTypeMarshallerWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(TagTypeMarshallerSchema).exactOptional(),
})

export type TagTypeMarshallerWrapped = z.infer<typeof TagTypeMarshallerWrappedSchema>

export const TwitterAccountSchema = z.any()

export type TwitterAccount = z.infer<typeof TwitterAccountSchema>

export const TweetSchema = z.object({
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

export type Tweet = z.infer<typeof TweetSchema>

export const TweetWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(TweetSchema).exactOptional(),
})

export type TweetWrapped = z.infer<typeof TweetWrappedSchema>

export const VideoSchema = z.object({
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

export type Video = z.infer<typeof VideoSchema>

export const VideoWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(VideoSchema).exactOptional(),
})

export type VideoWrapped = z.infer<typeof VideoWrappedSchema>

export const YoutubeMetadataSchema = z.object({})

export type YoutubeMetadata = z.infer<typeof YoutubeMetadataSchema>

export const YoutubeMetadataWrappedSchema = z.object({
  callback: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
  results: z.array(YoutubeMetadataSchema).exactOptional(),
})

export type YoutubeMetadataWrapped = z.infer<typeof YoutubeMetadataWrappedSchema>

export const TestSchema = z.any()

export type Test = z.infer<typeof TestSchema>

export const getResourcesJsonHandler = defineHandler({
  query: z.object({ q: z.string() }),
  response: z.array(ResourceWrappedSchema),
})

export const getResourcesCampaignsJsonHandler = defineHandler({
  query: z.object({
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: CampaignWrappedSchema,
})

export const getResourcesCampaignsIdJsonHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: CampaignWrappedSchema,
})

export const getResourcesCampaignsIdMediaJsonHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    sort: z.string().exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: MediaItemWrappedSchema,
})

export const getResourcesCampaignsIdSyndicateFormatHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() }),
  query: z.object({ displayMethod: z.string().exactOptional() }),
  response: SyndicateMarshallerWrappedSchema,
})

export const getResourcesLanguagesJsonHandler = defineHandler({
  query: z.object({
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: z.array(LanguageWrappedSchema),
})

export const getResourcesLanguagesIdJsonHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(LanguageWrappedSchema),
})

export const getResourcesMediaJsonHandler = defineHandler({
  query: z.object({
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    order: z.string().exactOptional(),
    mediaTypes: z.string().exactOptional(),
    name: z.string().exactOptional(),
    collectionId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(MediaItemWrappedSchema),
})

export const getResourcesMediaFeaturedJsonHandler = defineHandler({
  query: z.object({
    sort: z.string().exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(MediaItemSchema),
})

export const getResourcesMediaMostPopularMediaFormatHandler = defineHandler({
  param: z.object({ format: z.string() }),
  query: z.object({
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(MediaItemWrappedSchema),
})

export const getResourcesMediaSearchResultsJsonHandler = defineHandler({
  query: z.object({
    q: z.string(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(MediaItemWrappedSchema),
})

export const getResourcesMediaIdJsonHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(MediaItemWrappedSchema),
})

export const getResourcesMediaIdContentHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ calledByBuild: z.stringbool().exactOptional() }),
  response: z.string(),
})

export const getResourcesMediaIdEmbedJsonHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    flavor: z.string().exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    iframeName: z.string().exactOptional(),
    excludeJquery: z.stringbool().default(false).exactOptional(),
    excludeDiv: z.stringbool().default(false).exactOptional(),
    divId: z.string().exactOptional(),
    displayMethod: z.string().exactOptional(),
  }),
  response: z.string(),
})

export const getResourcesMediaIdPreviewJpgHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({}),
})

export const getResourcesMediaIdRelatedMediaFormatHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() }),
  query: z.object({
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: z.array(MediaItemWrappedSchema),
})

export const getResourcesMediaIdSyndicateFormatHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() }),
  query: z.object({
    cssClass: z.string().default('syndicate').exactOptional(),
    stripStyles: z.stringbool().default(false).exactOptional(),
    stripScripts: z.stringbool().default(false).exactOptional(),
    stripImages: z.stringbool().default(false).exactOptional(),
    stripBreaks: z.stringbool().default(false).exactOptional(),
    stripClasses: z.stringbool().default(false).exactOptional(),
    'font-size': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    imageFloat: z.string().exactOptional(),
    imageMargin: z.string().exactOptional(),
    autoplay: z.stringbool().default(true).exactOptional(),
    rel: z.stringbool().default(false).exactOptional(),
  }),
  response: SyndicateMarshallerWrappedSchema,
})

export const getResourcesMediaIdThumbnailJpgHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({}),
})

export const getResourcesMediaIdYoutubeMetaDataJsonHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.object({
    callback: z.string().exactOptional(),
    meta: MetaSchema.exactOptional(),
    results: z.array(YoutubeMetadataSchema).exactOptional(),
  }),
})

export const getResourcesMediaTypesFormatHandler = defineHandler({
  param: z.object({ format: z.string() }),
  response: z.array(MediaTypeHolderWrappedSchema),
})

export const getResourcesSourcesJsonHandler = defineHandler({
  query: z.object({
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: z.array(SourceWrappedSchema),
})

export const getResourcesSourcesIdJsonHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(SourceWrappedSchema),
})

export const getResourcesSourcesIdSyndicateFormatHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() }),
  query: z.object({ displayMethod: z.string().exactOptional() }),
  response: z.array(MediaItemWrappedSchema),
})

export const getResourcesTagsFormatHandler = defineHandler({
  param: z.object({ format: z.string() }),
  query: z.object({
    sort: z.string().exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    nameContains: z.string().exactOptional(),
    mediaId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    typeId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    typeName: z.string().exactOptional(),
  }),
  response: z.array(TagMarshallerWrappedSchema),
})

export const getResourcesTagsTagLanguagesFormatHandler = defineHandler({
  param: z.object({ format: z.string() }),
  response: z.array(TagLanguageMarshallerWrappedSchema),
})

export const getResourcesTagsTagTypesFormatHandler = defineHandler({
  param: z.object({ format: z.string() }),
  response: z.array(TagTypeMarshallerWrappedSchema),
})

export const getResourcesTagsIdFormatHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() }),
  response: z.array(TagMarshallerWrappedSchema),
})

export const getResourcesTagsIdMediaFormatHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() }),
  query: z.object({
    sort: z.string().exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(MediaItemWrappedSchema),
})

export const getResourcesTagsIdRelatedFormatHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() }),
  query: z.object({
    sort: z.string().exactOptional(),
    max: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(TagMarshallerWrappedSchema),
})

export const getResourcesTagsIdSyndicateFormatHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() }),
  query: z.object({ displayMethod: z.string().exactOptional() }),
  response: z.string(),
})

export const getResourcesUserMediaListsIdJsonHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ displayMethod: z.string().exactOptional() }),
  response: z.array(MediaItemWrappedSchema),
})
