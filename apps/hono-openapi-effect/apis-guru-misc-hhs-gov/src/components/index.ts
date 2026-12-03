import { Schema, SchemaTransformation } from 'effect'

export const AlternateImageSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'AlternateImage' })

export type AlternateImage = Schema.Schema.Type<typeof AlternateImageSchema>

export const MessageSchema = Schema.Struct({
  errorCode: Schema.optionalKey(Schema.String),
  errorDetail: Schema.optionalKey(Schema.String),
  errorMessage: Schema.optionalKey(Schema.String),
  userMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const PaginationSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  currentUrl: Schema.optionalKey(Schema.String),
  max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nextUrl: Schema.optionalKey(Schema.String),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pageNum: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  previousUrl: Schema.optionalKey(Schema.String),
  sort: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Pagination' })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const MetaSchema = Schema.Struct({
  messages: Schema.optionalKey(Schema.Array(MessageSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'Meta' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const AlternateImageWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(AlternateImageSchema)),
}).annotate({ identifier: 'AlternateImageWrapped' })

export type AlternateImageWrapped = Schema.Schema.Type<typeof AlternateImageWrappedSchema>

export const SourceSchema = Schema.Struct({
  acronym: Schema.optionalKey(Schema.String),
  contactEmail: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  largeLogoUrl: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  smallLogoUrl: Schema.optionalKey(Schema.String),
  websiteUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Source' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const CampaignSchema = Schema.Struct({
  contactEmail: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'Campaign' })

export type Campaign = Schema.Schema.Type<typeof CampaignSchema>

export const CampaignWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(CampaignSchema)),
}).annotate({ identifier: 'CampaignWrapped' })

export type CampaignWrapped = Schema.Schema.Type<typeof CampaignWrappedSchema>

export const ExtendedAttributeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ExtendedAttribute' })

export type ExtendedAttribute = Schema.Schema.Type<typeof ExtendedAttributeSchema>

export const LanguageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  isActive: Schema.optionalKey(Schema.Boolean),
  isoCode: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Language' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const CollectionSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Collection' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(CollectionSchema)),
}).annotate({ identifier: 'CollectionWrapped' })

export type CollectionWrapped = Schema.Schema.Type<typeof CollectionWrappedSchema>

export const ExtendedAttributeWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
}).annotate({ identifier: 'ExtendedAttributeWrapped' })

export type ExtendedAttributeWrapped = Schema.Schema.Type<typeof ExtendedAttributeWrappedSchema>

export const HtmlSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Html' })

export type Html = Schema.Schema.Type<typeof HtmlSchema>

export const HtmlWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(HtmlSchema)),
}).annotate({ identifier: 'HtmlWrapped' })

export type HtmlWrapped = Schema.Schema.Type<typeof HtmlWrappedSchema>

export const ImageSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Image' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const ImageWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(ImageSchema)),
}).annotate({ identifier: 'ImageWrapped' })

export type ImageWrapped = Schema.Schema.Type<typeof ImageWrappedSchema>

export const InfographicSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Infographic' })

export type Infographic = Schema.Schema.Type<typeof InfographicSchema>

export const InfographicWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(InfographicSchema)),
}).annotate({ identifier: 'InfographicWrapped' })

export type InfographicWrapped = Schema.Schema.Type<typeof InfographicWrappedSchema>

export const LanguageWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(LanguageSchema)),
}).annotate({ identifier: 'LanguageWrapped' })

export type LanguageWrapped = Schema.Schema.Type<typeof LanguageWrappedSchema>

export const MediaItemSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'MediaItem' })

export type MediaItem = Schema.Schema.Type<typeof MediaItemSchema>

export const MediaItemWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(MediaItemSchema)),
}).annotate({ identifier: 'MediaItemWrapped' })

export type MediaItemWrapped = Schema.Schema.Type<typeof MediaItemWrappedSchema>

export const MediaTypeHolderSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'MediaTypeHolder' })

export type MediaTypeHolder = Schema.Schema.Type<typeof MediaTypeHolderSchema>

export const MediaTypeHolderWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(MediaTypeHolderSchema)),
}).annotate({ identifier: 'MediaTypeHolderWrapped' })

export type MediaTypeHolderWrapped = Schema.Schema.Type<typeof MediaTypeHolderWrappedSchema>

export const MessageWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(MessageSchema)),
}).annotate({ identifier: 'MessageWrapped' })

export type MessageWrapped = Schema.Schema.Type<typeof MessageWrappedSchema>

export const MetaWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(MetaSchema)),
}).annotate({ identifier: 'MetaWrapped' })

export type MetaWrapped = Schema.Schema.Type<typeof MetaWrappedSchema>

export const PDFSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PDF' })

export type PDF = Schema.Schema.Type<typeof PDFSchema>

export const PDFWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(PDFSchema)),
}).annotate({ identifier: 'PDFWrapped' })

export type PDFWrapped = Schema.Schema.Type<typeof PDFWrappedSchema>

export const PaginationWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(PaginationSchema)),
}).annotate({ identifier: 'PaginationWrapped' })

export type PaginationWrapped = Schema.Schema.Type<typeof PaginationWrappedSchema>

export const ResourceWrappedSchema = Schema.Unknown.annotate({ identifier: 'ResourceWrapped' })

export type ResourceWrapped = Schema.Schema.Type<typeof ResourceWrappedSchema>

export const SourceWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(SourceSchema)),
}).annotate({ identifier: 'SourceWrapped' })

export type SourceWrapped = Schema.Schema.Type<typeof SourceWrappedSchema>

export const SyndicateMarshallerSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  sourceUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SyndicateMarshaller' })

export type SyndicateMarshaller = Schema.Schema.Type<typeof SyndicateMarshallerSchema>

export const SyndicateMarshallerWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(SyndicateMarshallerSchema)),
}).annotate({ identifier: 'SyndicateMarshallerWrapped' })

export type SyndicateMarshallerWrapped = Schema.Schema.Type<typeof SyndicateMarshallerWrappedSchema>

export const TagLanguageMarshallerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  isActive: Schema.optionalKey(Schema.Boolean),
  isoCode: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TagLanguageMarshaller' })

export type TagLanguageMarshaller = Schema.Schema.Type<typeof TagLanguageMarshallerSchema>

export const TagLanguageMarshallerWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(TagLanguageMarshallerSchema)),
}).annotate({ identifier: 'TagLanguageMarshallerWrapped' })

export type TagLanguageMarshallerWrapped = Schema.Schema.Type<
  typeof TagLanguageMarshallerWrappedSchema
>

export const TagTypeMarshallerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TagTypeMarshaller' })

export type TagTypeMarshaller = Schema.Schema.Type<typeof TagTypeMarshallerSchema>

export const TagMarshallerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  language: Schema.optionalKey(TagLanguageMarshallerSchema),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(TagTypeMarshallerSchema),
}).annotate({ identifier: 'TagMarshaller' })

export type TagMarshaller = Schema.Schema.Type<typeof TagMarshallerSchema>

export const TagMarshallerWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(TagMarshallerSchema)),
}).annotate({ identifier: 'TagMarshallerWrapped' })

export type TagMarshallerWrapped = Schema.Schema.Type<typeof TagMarshallerWrappedSchema>

export const TagTypeMarshallerWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(TagTypeMarshallerSchema)),
}).annotate({ identifier: 'TagTypeMarshallerWrapped' })

export type TagTypeMarshallerWrapped = Schema.Schema.Type<typeof TagTypeMarshallerWrappedSchema>

export const TwitterAccountSchema = Schema.Unknown.annotate({ identifier: 'TwitterAccount' })

export type TwitterAccount = Schema.Schema.Type<typeof TwitterAccountSchema>

export const TweetSchema = Schema.Struct({
  account: Schema.optionalKey(TwitterAccountSchema),
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  mediaUrl: Schema.optionalKey(Schema.String),
  messageText: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
  tweetDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  tweetId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  videoVariantUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Tweet' })

export type Tweet = Schema.Schema.Type<typeof TweetSchema>

export const TweetWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(TweetSchema)),
}).annotate({ identifier: 'TweetWrapped' })

export type TweetWrapped = Schema.Schema.Type<typeof TweetWrappedSchema>

export const VideoSchema = Schema.Struct({
  campaigns: Schema.optionalKey(Schema.Array(CampaignSchema)),
  createdBy: Schema.optionalKey(Schema.String),
  customAttributionUrl: Schema.optionalKey(Schema.String),
  customPreviewUrl: Schema.optionalKey(Schema.String),
  customThumbnailUrl: Schema.optionalKey(Schema.String),
  dateContentAuthored: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentPublished: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentReviewed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateContentUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationCaptured: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateSyndicationVisible: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  extendedAttributes: Schema.optionalKey(Schema.Array(ExtendedAttributeSchema)),
  externalGuid: Schema.optionalKey(Schema.String),
  foreignSyndicationAPIUrl: Schema.optionalKey(Schema.String),
  hash: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  language: Schema.optionalKey(LanguageSchema),
  mediaType: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(SourceSchema),
  sourceUrl: Schema.optionalKey(Schema.String),
  targetUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Video' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const VideoWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(VideoSchema)),
}).annotate({ identifier: 'VideoWrapped' })

export type VideoWrapped = Schema.Schema.Type<typeof VideoWrappedSchema>

export const YoutubeMetadataSchema = Schema.Struct({}).annotate({ identifier: 'YoutubeMetadata' })

export type YoutubeMetadata = Schema.Schema.Type<typeof YoutubeMetadataSchema>

export const YoutubeMetadataWrappedSchema = Schema.Struct({
  callback: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
  results: Schema.optionalKey(Schema.Array(YoutubeMetadataSchema)),
}).annotate({ identifier: 'YoutubeMetadataWrapped' })

export type YoutubeMetadataWrapped = Schema.Schema.Type<typeof YoutubeMetadataWrappedSchema>

export const TestSchema = Schema.Unknown.annotate({ identifier: 'test' })

export type Test = Schema.Schema.Type<typeof TestSchema>
