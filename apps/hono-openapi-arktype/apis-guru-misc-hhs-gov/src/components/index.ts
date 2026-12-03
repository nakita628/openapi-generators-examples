import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AlternateImageSchema = type({
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'url?': 'string',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'AlternateImage' })

export type AlternateImage = typeof AlternateImageSchema.infer

export const MessageSchema = type({
  'errorCode?': 'string',
  'errorDetail?': 'string',
  'errorMessage?': 'string',
  'userMessage?': 'string',
}).configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const PaginationSchema = type({
  'count?': 'number.integer',
  'currentUrl?': 'string',
  'max?': 'number.integer',
  'nextUrl?': 'string',
  'offset?': 'number.integer',
  'pageNum?': 'number.integer',
  'previousUrl?': 'string',
  'sort?': 'string',
  'total?': 'number.integer',
  'totalPages?': 'number.integer',
}).configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const MetaSchema = type({
  'messages?': type(MessageSchema).array(),
  'pagination?': PaginationSchema,
  'status?': 'number.integer',
}).configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const AlternateImageWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(AlternateImageSchema).array(),
}).configure({ ref: 'AlternateImageWrapped' })

export type AlternateImageWrapped = typeof AlternateImageWrappedSchema.infer

export const SourceSchema = type({
  'acronym?': 'string',
  'contactEmail?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'largeLogoUrl?': 'string',
  'name?': 'string',
  'smallLogoUrl?': 'string',
  'websiteUrl?': 'string',
}).configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const CampaignSchema = type({
  'contactEmail?': 'string',
  'description?': 'string',
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'source?': SourceSchema,
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).configure({ ref: 'Campaign' })

export type Campaign = typeof CampaignSchema.infer

export const CampaignWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(CampaignSchema).array(),
}).configure({ ref: 'CampaignWrapped' })

export type CampaignWrapped = typeof CampaignWrappedSchema.infer

export const ExtendedAttributeSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'value?': 'string',
}).configure({ ref: 'ExtendedAttribute' })

export type ExtendedAttribute = typeof ExtendedAttributeSchema.infer

export const LanguageSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isActive?': 'boolean',
  'isoCode?': 'string',
  'name?': 'string',
}).configure({ ref: 'Language' })

export type Language = typeof LanguageSchema.infer

export const CollectionSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
}).configure({ ref: 'Collection' })

export type Collection = typeof CollectionSchema.infer

export const CollectionWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(CollectionSchema).array(),
}).configure({ ref: 'CollectionWrapped' })

export type CollectionWrapped = typeof CollectionWrappedSchema.infer

export const ExtendedAttributeWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(ExtendedAttributeSchema).array(),
}).configure({ ref: 'ExtendedAttributeWrapped' })

export type ExtendedAttributeWrapped = typeof ExtendedAttributeWrappedSchema.infer

export const HtmlSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
}).configure({ ref: 'Html' })

export type Html = typeof HtmlSchema.infer

export const HtmlWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(HtmlSchema).array(),
}).configure({ ref: 'HtmlWrapped' })

export type HtmlWrapped = typeof HtmlWrappedSchema.infer

export const ImageSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Image' })

export type Image = typeof ImageSchema.infer

export const ImageWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(ImageSchema).array(),
}).configure({ ref: 'ImageWrapped' })

export type ImageWrapped = typeof ImageWrappedSchema.infer

export const InfographicSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Infographic' })

export type Infographic = typeof InfographicSchema.infer

export const InfographicWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(InfographicSchema).array(),
}).configure({ ref: 'InfographicWrapped' })

export type InfographicWrapped = typeof InfographicWrappedSchema.infer

export const LanguageWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(LanguageSchema).array(),
}).configure({ ref: 'LanguageWrapped' })

export type LanguageWrapped = typeof LanguageWrappedSchema.infer

export const MediaItemSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
}).configure({ ref: 'MediaItem' })

export type MediaItem = typeof MediaItemSchema.infer

export const MediaItemWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(MediaItemSchema).array(),
}).configure({ ref: 'MediaItemWrapped' })

export type MediaItemWrapped = typeof MediaItemWrappedSchema.infer

export const MediaTypeHolderSchema = type({
  'description?': 'string',
  'name?': 'string',
}).configure({ ref: 'MediaTypeHolder' })

export type MediaTypeHolder = typeof MediaTypeHolderSchema.infer

export const MediaTypeHolderWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(MediaTypeHolderSchema).array(),
}).configure({ ref: 'MediaTypeHolderWrapped' })

export type MediaTypeHolderWrapped = typeof MediaTypeHolderWrappedSchema.infer

export const MessageWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(MessageSchema).array(),
}).configure({ ref: 'MessageWrapped' })

export type MessageWrapped = typeof MessageWrappedSchema.infer

export const MetaWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(MetaSchema).array(),
}).configure({ ref: 'MetaWrapped' })

export type MetaWrapped = typeof MetaWrappedSchema.infer

export const PDFSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
}).configure({ ref: 'PDF' })

export type PDF = typeof PDFSchema.infer

export const PDFWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(PDFSchema).array(),
}).configure({ ref: 'PDFWrapped' })

export type PDFWrapped = typeof PDFWrappedSchema.infer

export const PaginationWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(PaginationSchema).array(),
}).configure({ ref: 'PaginationWrapped' })

export type PaginationWrapped = typeof PaginationWrappedSchema.infer

export const ResourceWrappedSchema = type('unknown').configure({ ref: 'ResourceWrapped' })

export type ResourceWrapped = typeof ResourceWrappedSchema.infer

export const SourceWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(SourceSchema).array(),
}).configure({ ref: 'SourceWrapped' })

export type SourceWrapped = typeof SourceWrappedSchema.infer

export const SyndicateMarshallerSchema = type({
  'content?': 'string',
  'description?': 'string',
  'id?': 'number.integer',
  'mediaType?': 'string',
  'name?': 'string',
  'sourceUrl?': 'string',
}).configure({ ref: 'SyndicateMarshaller' })

export type SyndicateMarshaller = typeof SyndicateMarshallerSchema.infer

export const SyndicateMarshallerWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(SyndicateMarshallerSchema).array(),
}).configure({ ref: 'SyndicateMarshallerWrapped' })

export type SyndicateMarshallerWrapped = typeof SyndicateMarshallerWrappedSchema.infer

export const TagLanguageMarshallerSchema = type({
  'id?': 'number.integer',
  'isActive?': 'boolean',
  'isoCode?': 'string',
  'name?': 'string',
}).configure({ ref: 'TagLanguageMarshaller' })

export type TagLanguageMarshaller = typeof TagLanguageMarshallerSchema.infer

export const TagLanguageMarshallerWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(TagLanguageMarshallerSchema).array(),
}).configure({ ref: 'TagLanguageMarshallerWrapped' })

export type TagLanguageMarshallerWrapped = typeof TagLanguageMarshallerWrappedSchema.infer

export const TagTypeMarshallerSchema = type({
  'id?': 'number.integer',
  'name?': 'string',
}).configure({ ref: 'TagTypeMarshaller' })

export type TagTypeMarshaller = typeof TagTypeMarshallerSchema.infer

export const TagMarshallerSchema = type({
  'id?': 'number.integer',
  'language?': TagLanguageMarshallerSchema,
  'name?': 'string',
  'type?': TagTypeMarshallerSchema,
}).configure({ ref: 'TagMarshaller' })

export type TagMarshaller = typeof TagMarshallerSchema.infer

export const TagMarshallerWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(TagMarshallerSchema).array(),
}).configure({ ref: 'TagMarshallerWrapped' })

export type TagMarshallerWrapped = typeof TagMarshallerWrappedSchema.infer

export const TagTypeMarshallerWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(TagTypeMarshallerSchema).array(),
}).configure({ ref: 'TagTypeMarshallerWrapped' })

export type TagTypeMarshallerWrapped = typeof TagTypeMarshallerWrappedSchema.infer

export const TwitterAccountSchema = type('unknown').configure({ ref: 'TwitterAccount' })

export type TwitterAccount = typeof TwitterAccountSchema.infer

export const TweetSchema = type({
  'account?': TwitterAccountSchema,
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'mediaUrl?': 'string',
  'messageText?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
  'tweetDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'tweetId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videoVariantUrl?': 'string',
}).configure({ ref: 'Tweet' })

export type Tweet = typeof TweetSchema.infer

export const TweetWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(TweetSchema).array(),
}).configure({ ref: 'TweetWrapped' })

export type TweetWrapped = typeof TweetWrappedSchema.infer

export const VideoSchema = type({
  'campaigns?': type(CampaignSchema).array(),
  'createdBy?': 'string',
  'customAttributionUrl?': 'string',
  'customPreviewUrl?': 'string',
  'customThumbnailUrl?': 'string',
  'dateContentAuthored?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentPublished?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentReviewed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateContentUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationCaptured?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateSyndicationVisible?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  'extendedAttributes?': type(ExtendedAttributeSchema).array(),
  'externalGuid?': 'string',
  'foreignSyndicationAPIUrl?': 'string',
  'hash?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': LanguageSchema,
  'mediaType?': 'string',
  'name?': 'string',
  'source?': SourceSchema,
  'sourceUrl?': 'string',
  'targetUrl?': 'string',
}).configure({ ref: 'Video' })

export type Video = typeof VideoSchema.infer

export const VideoWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(VideoSchema).array(),
}).configure({ ref: 'VideoWrapped' })

export type VideoWrapped = typeof VideoWrappedSchema.infer

export const YoutubeMetadataSchema = type({}).configure({ ref: 'YoutubeMetadata' })

export type YoutubeMetadata = typeof YoutubeMetadataSchema.infer

export const YoutubeMetadataWrappedSchema = type({
  'callback?': 'string',
  'meta?': MetaSchema,
  'results?': type(YoutubeMetadataSchema).array(),
}).configure({ ref: 'YoutubeMetadataWrapped' })

export type YoutubeMetadataWrapped = typeof YoutubeMetadataWrappedSchema.infer

export const TestSchema = type('unknown').configure({ ref: 'test' })

export type Test = typeof TestSchema.infer
