import * as v from 'valibot'

export const AlternateImageSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      url: v.string(),
      width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'AlternateImage' }),
)

export type AlternateImage = v.InferOutput<typeof AlternateImageSchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.string(),
      errorDetail: v.string(),
      errorMessage: v.string(),
      userMessage: v.string(),
    }),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      currentUrl: v.string(),
      max: v.pipe(v.number(), v.integer()),
      nextUrl: v.string(),
      offset: v.pipe(v.number(), v.integer()),
      pageNum: v.pipe(v.number(), v.integer()),
      previousUrl: v.string(),
      sort: v.string(),
      total: v.pipe(v.number(), v.integer()),
      totalPages: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      messages: v.array(MessageSchema),
      pagination: PaginationSchema,
      status: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const AlternateImageWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(AlternateImageSchema) }),
  ),
  v.metadata({ ref: 'AlternateImageWrapped' }),
)

export type AlternateImageWrapped = v.InferOutput<typeof AlternateImageWrappedSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      acronym: v.string(),
      contactEmail: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      largeLogoUrl: v.string(),
      name: v.string(),
      smallLogoUrl: v.string(),
      websiteUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const CampaignSchema = v.pipe(
  v.partial(
    v.object({
      contactEmail: v.string(),
      description: v.string(),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      source: SourceSchema,
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Campaign' }),
)

export type Campaign = v.InferOutput<typeof CampaignSchema>

export const CampaignWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(CampaignSchema) })),
  v.metadata({ ref: 'CampaignWrapped' }),
)

export type CampaignWrapped = v.InferOutput<typeof CampaignWrappedSchema>

export const ExtendedAttributeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'ExtendedAttribute' }),
)

export type ExtendedAttribute = v.InferOutput<typeof ExtendedAttributeSchema>

export const LanguageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isActive: v.boolean(),
      isoCode: v.string(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const CollectionSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.array(CampaignSchema),
      createdBy: v.string(),
      customAttributionUrl: v.string(),
      customPreviewUrl: v.string(),
      customThumbnailUrl: v.string(),
      dateContentAuthored: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentPublished: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentReviewed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationCaptured: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationVisible: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      description: v.string(),
      extendedAttributes: v.array(ExtendedAttributeSchema),
      externalGuid: v.string(),
      foreignSyndicationAPIUrl: v.string(),
      hash: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      language: LanguageSchema,
      mediaType: v.string(),
      name: v.string(),
      source: SourceSchema,
      sourceUrl: v.string(),
      targetUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'Collection' }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(CollectionSchema) }),
  ),
  v.metadata({ ref: 'CollectionWrapped' }),
)

export type CollectionWrapped = v.InferOutput<typeof CollectionWrappedSchema>

export const ExtendedAttributeWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(ExtendedAttributeSchema) }),
  ),
  v.metadata({ ref: 'ExtendedAttributeWrapped' }),
)

export type ExtendedAttributeWrapped = v.InferOutput<typeof ExtendedAttributeWrappedSchema>

export const HtmlSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.array(CampaignSchema),
      createdBy: v.string(),
      customAttributionUrl: v.string(),
      customPreviewUrl: v.string(),
      customThumbnailUrl: v.string(),
      dateContentAuthored: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentPublished: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentReviewed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationCaptured: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationVisible: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      description: v.string(),
      extendedAttributes: v.array(ExtendedAttributeSchema),
      externalGuid: v.string(),
      foreignSyndicationAPIUrl: v.string(),
      hash: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      language: LanguageSchema,
      mediaType: v.string(),
      name: v.string(),
      source: SourceSchema,
      sourceUrl: v.string(),
      targetUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'Html' }),
)

export type Html = v.InferOutput<typeof HtmlSchema>

export const HtmlWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(HtmlSchema) })),
  v.metadata({ ref: 'HtmlWrapped' }),
)

export type HtmlWrapped = v.InferOutput<typeof HtmlWrappedSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.array(CampaignSchema),
      createdBy: v.string(),
      customAttributionUrl: v.string(),
      customPreviewUrl: v.string(),
      customThumbnailUrl: v.string(),
      dateContentAuthored: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentPublished: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentReviewed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationCaptured: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationVisible: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      description: v.string(),
      extendedAttributes: v.array(ExtendedAttributeSchema),
      externalGuid: v.string(),
      foreignSyndicationAPIUrl: v.string(),
      hash: v.string(),
      height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      language: LanguageSchema,
      mediaType: v.string(),
      name: v.string(),
      source: SourceSchema,
      sourceUrl: v.string(),
      targetUrl: v.string(),
      width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ImageWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(ImageSchema) })),
  v.metadata({ ref: 'ImageWrapped' }),
)

export type ImageWrapped = v.InferOutput<typeof ImageWrappedSchema>

export const InfographicSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.array(CampaignSchema),
      createdBy: v.string(),
      customAttributionUrl: v.string(),
      customPreviewUrl: v.string(),
      customThumbnailUrl: v.string(),
      dateContentAuthored: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentPublished: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentReviewed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationCaptured: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationVisible: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      description: v.string(),
      extendedAttributes: v.array(ExtendedAttributeSchema),
      externalGuid: v.string(),
      foreignSyndicationAPIUrl: v.string(),
      hash: v.string(),
      height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      language: LanguageSchema,
      mediaType: v.string(),
      name: v.string(),
      source: SourceSchema,
      sourceUrl: v.string(),
      targetUrl: v.string(),
      width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Infographic' }),
)

export type Infographic = v.InferOutput<typeof InfographicSchema>

export const InfographicWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(InfographicSchema) }),
  ),
  v.metadata({ ref: 'InfographicWrapped' }),
)

export type InfographicWrapped = v.InferOutput<typeof InfographicWrappedSchema>

export const LanguageWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(LanguageSchema) })),
  v.metadata({ ref: 'LanguageWrapped' }),
)

export type LanguageWrapped = v.InferOutput<typeof LanguageWrappedSchema>

export const MediaItemSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.array(CampaignSchema),
      createdBy: v.string(),
      customAttributionUrl: v.string(),
      customPreviewUrl: v.string(),
      customThumbnailUrl: v.string(),
      dateContentAuthored: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentPublished: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentReviewed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationCaptured: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationVisible: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      description: v.string(),
      extendedAttributes: v.array(ExtendedAttributeSchema),
      externalGuid: v.string(),
      foreignSyndicationAPIUrl: v.string(),
      hash: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      language: LanguageSchema,
      mediaType: v.string(),
      name: v.string(),
      source: SourceSchema,
      sourceUrl: v.string(),
      targetUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'MediaItem' }),
)

export type MediaItem = v.InferOutput<typeof MediaItemSchema>

export const MediaItemWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(MediaItemSchema) }),
  ),
  v.metadata({ ref: 'MediaItemWrapped' }),
)

export type MediaItemWrapped = v.InferOutput<typeof MediaItemWrappedSchema>

export const MediaTypeHolderSchema = v.pipe(
  v.partial(v.object({ description: v.string(), name: v.string() })),
  v.metadata({ ref: 'MediaTypeHolder' }),
)

export type MediaTypeHolder = v.InferOutput<typeof MediaTypeHolderSchema>

export const MediaTypeHolderWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(MediaTypeHolderSchema) }),
  ),
  v.metadata({ ref: 'MediaTypeHolderWrapped' }),
)

export type MediaTypeHolderWrapped = v.InferOutput<typeof MediaTypeHolderWrappedSchema>

export const MessageWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(MessageSchema) })),
  v.metadata({ ref: 'MessageWrapped' }),
)

export type MessageWrapped = v.InferOutput<typeof MessageWrappedSchema>

export const MetaWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(MetaSchema) })),
  v.metadata({ ref: 'MetaWrapped' }),
)

export type MetaWrapped = v.InferOutput<typeof MetaWrappedSchema>

export const PDFSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.array(CampaignSchema),
      createdBy: v.string(),
      customAttributionUrl: v.string(),
      customPreviewUrl: v.string(),
      customThumbnailUrl: v.string(),
      dateContentAuthored: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentPublished: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentReviewed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationCaptured: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationVisible: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      description: v.string(),
      extendedAttributes: v.array(ExtendedAttributeSchema),
      externalGuid: v.string(),
      foreignSyndicationAPIUrl: v.string(),
      hash: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      language: LanguageSchema,
      mediaType: v.string(),
      name: v.string(),
      source: SourceSchema,
      sourceUrl: v.string(),
      targetUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'PDF' }),
)

export type PDF = v.InferOutput<typeof PDFSchema>

export const PDFWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(PDFSchema) })),
  v.metadata({ ref: 'PDFWrapped' }),
)

export type PDFWrapped = v.InferOutput<typeof PDFWrappedSchema>

export const PaginationWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(PaginationSchema) }),
  ),
  v.metadata({ ref: 'PaginationWrapped' }),
)

export type PaginationWrapped = v.InferOutput<typeof PaginationWrappedSchema>

export const ResourceWrappedSchema = v.pipe(v.any(), v.metadata({ ref: 'ResourceWrapped' }))

export type ResourceWrapped = v.InferOutput<typeof ResourceWrappedSchema>

export const SourceWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(SourceSchema) })),
  v.metadata({ ref: 'SourceWrapped' }),
)

export type SourceWrapped = v.InferOutput<typeof SourceWrappedSchema>

export const SyndicateMarshallerSchema = v.pipe(
  v.partial(
    v.object({
      content: v.string(),
      description: v.string(),
      id: v.pipe(v.number(), v.integer()),
      mediaType: v.string(),
      name: v.string(),
      sourceUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'SyndicateMarshaller' }),
)

export type SyndicateMarshaller = v.InferOutput<typeof SyndicateMarshallerSchema>

export const SyndicateMarshallerWrappedSchema = v.pipe(
  v.partial(
    v.object({
      callback: v.string(),
      meta: MetaSchema,
      results: v.array(SyndicateMarshallerSchema),
    }),
  ),
  v.metadata({ ref: 'SyndicateMarshallerWrapped' }),
)

export type SyndicateMarshallerWrapped = v.InferOutput<typeof SyndicateMarshallerWrappedSchema>

export const TagLanguageMarshallerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      isActive: v.boolean(),
      isoCode: v.string(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'TagLanguageMarshaller' }),
)

export type TagLanguageMarshaller = v.InferOutput<typeof TagLanguageMarshallerSchema>

export const TagLanguageMarshallerWrappedSchema = v.pipe(
  v.partial(
    v.object({
      callback: v.string(),
      meta: MetaSchema,
      results: v.array(TagLanguageMarshallerSchema),
    }),
  ),
  v.metadata({ ref: 'TagLanguageMarshallerWrapped' }),
)

export type TagLanguageMarshallerWrapped = v.InferOutput<typeof TagLanguageMarshallerWrappedSchema>

export const TagTypeMarshallerSchema = v.pipe(
  v.partial(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() })),
  v.metadata({ ref: 'TagTypeMarshaller' }),
)

export type TagTypeMarshaller = v.InferOutput<typeof TagTypeMarshallerSchema>

export const TagMarshallerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      language: TagLanguageMarshallerSchema,
      name: v.string(),
      type: TagTypeMarshallerSchema,
    }),
  ),
  v.metadata({ ref: 'TagMarshaller' }),
)

export type TagMarshaller = v.InferOutput<typeof TagMarshallerSchema>

export const TagMarshallerWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(TagMarshallerSchema) }),
  ),
  v.metadata({ ref: 'TagMarshallerWrapped' }),
)

export type TagMarshallerWrapped = v.InferOutput<typeof TagMarshallerWrappedSchema>

export const TagTypeMarshallerWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(TagTypeMarshallerSchema) }),
  ),
  v.metadata({ ref: 'TagTypeMarshallerWrapped' }),
)

export type TagTypeMarshallerWrapped = v.InferOutput<typeof TagTypeMarshallerWrappedSchema>

export const TwitterAccountSchema = v.pipe(v.any(), v.metadata({ ref: 'TwitterAccount' }))

export type TwitterAccount = v.InferOutput<typeof TwitterAccountSchema>

export const TweetSchema = v.pipe(
  v.partial(
    v.object({
      account: TwitterAccountSchema,
      campaigns: v.array(CampaignSchema),
      createdBy: v.string(),
      customAttributionUrl: v.string(),
      customPreviewUrl: v.string(),
      customThumbnailUrl: v.string(),
      dateContentAuthored: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentPublished: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentReviewed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationCaptured: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationVisible: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      description: v.string(),
      extendedAttributes: v.array(ExtendedAttributeSchema),
      externalGuid: v.string(),
      foreignSyndicationAPIUrl: v.string(),
      hash: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      language: LanguageSchema,
      mediaType: v.string(),
      mediaUrl: v.string(),
      messageText: v.string(),
      name: v.string(),
      source: SourceSchema,
      sourceUrl: v.string(),
      targetUrl: v.string(),
      tweetDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      tweetId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      videoVariantUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'Tweet' }),
)

export type Tweet = v.InferOutput<typeof TweetSchema>

export const TweetWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(TweetSchema) })),
  v.metadata({ ref: 'TweetWrapped' }),
)

export type TweetWrapped = v.InferOutput<typeof TweetWrappedSchema>

export const VideoSchema = v.pipe(
  v.partial(
    v.object({
      campaigns: v.array(CampaignSchema),
      createdBy: v.string(),
      customAttributionUrl: v.string(),
      customPreviewUrl: v.string(),
      customThumbnailUrl: v.string(),
      dateContentAuthored: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentPublished: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentReviewed: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateContentUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationCaptured: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationUpdated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dateSyndicationVisible: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      description: v.string(),
      extendedAttributes: v.array(ExtendedAttributeSchema),
      externalGuid: v.string(),
      foreignSyndicationAPIUrl: v.string(),
      hash: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      language: LanguageSchema,
      mediaType: v.string(),
      name: v.string(),
      source: SourceSchema,
      sourceUrl: v.string(),
      targetUrl: v.string(),
    }),
  ),
  v.metadata({ ref: 'Video' }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const VideoWrappedSchema = v.pipe(
  v.partial(v.object({ callback: v.string(), meta: MetaSchema, results: v.array(VideoSchema) })),
  v.metadata({ ref: 'VideoWrapped' }),
)

export type VideoWrapped = v.InferOutput<typeof VideoWrappedSchema>

export const YoutubeMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'YoutubeMetadata' }),
)

export type YoutubeMetadata = v.InferOutput<typeof YoutubeMetadataSchema>

export const YoutubeMetadataWrappedSchema = v.pipe(
  v.partial(
    v.object({ callback: v.string(), meta: MetaSchema, results: v.array(YoutubeMetadataSchema) }),
  ),
  v.metadata({ ref: 'YoutubeMetadataWrapped' }),
)

export type YoutubeMetadataWrapped = v.InferOutput<typeof YoutubeMetadataWrappedSchema>

export const TestSchema = v.pipe(v.any(), v.metadata({ ref: 'test' }))

export type Test = v.InferOutput<typeof TestSchema>
