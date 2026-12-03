import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DataModelSchema = v.partial(
  v.object({
    key: v.string(),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type DataModel = v.InferOutput<typeof DataModelSchema>

export const ArticleSchema = DataModelSchema

export type Article = v.InferOutput<typeof ArticleSchema>

export const AssetSchema = v.partial(
  v.object({
    key: v.string(),
    label: v.string(),
    length: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const DataIndexSchema = DataModelSchema

export type DataIndex = v.InferOutput<typeof DataIndexSchema>

export const CategorySchema = DataIndexSchema

export type Category = v.InferOutput<typeof CategorySchema>

export const ContactSchema = v.partial(
  v.object({
    emailAddress: v.string(),
    fullName: v.string(),
    mobileNumber: v.string(),
    phoneNumber: v.string(),
  }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const DocumentContactSchema = v.partial(v.object({ details: v.string(), title: v.string() }))

export type DocumentContact = v.InferOutput<typeof DocumentContactSchema>

export const DocumentSchema = v.partial(
  v.object({
    byline: v.string(),
    contacts: v.array(DocumentContactSchema),
    detailsHtml: v.string(),
    headline: v.string(),
    languageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageTitle: v.string(),
    subheadline: v.string(),
  }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const EditionSchema = DataModelSchema

export type Edition = v.InferOutput<typeof EditionSchema>

export const EditionImageSchema = DataModelSchema

export type EditionImage = v.InferOutput<typeof EditionImageSchema>

export const FacebookPostSchema = DataModelSchema

export type FacebookPost = v.InferOutput<typeof FacebookPostSchema>

export const HomeSchema = DataIndexSchema

export type Home = v.InferOutput<typeof HomeSchema>

export const KeyValuePair2Schema = v.partial(
  v.object({
    key: v.pipe(v.string(), v.metadata({ readOnly: true })),
    value: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type KeyValuePair2 = v.InferOutput<typeof KeyValuePair2Schema>

export const MinisterSchema = DataModelSchema

export type Minister = v.InferOutput<typeof MinisterSchema>

export const ResourceLinkSchema = DataModelSchema

export type ResourceLink = v.InferOutput<typeof ResourceLinkSchema>

export const MinistrySchema = CategorySchema

export type Ministry = v.InferOutput<typeof MinistrySchema>

export const NewsletterSchema = DataModelSchema

export type Newsletter = v.InferOutput<typeof NewsletterSchema>

export const PostSchema = DataModelSchema

export type Post = v.InferOutput<typeof PostSchema>

export const SectorSchema = CategorySchema

export type Sector = v.InferOutput<typeof SectorSchema>

export const ServiceSchema = CategorySchema

export type Service = v.InferOutput<typeof ServiceSchema>

export const SlideSchema = DataModelSchema

export type Slide = v.InferOutput<typeof SlideSchema>

export const TagSchema = CategorySchema

export type Tag = v.InferOutput<typeof TagSchema>

export const ThemeSchema = CategorySchema

export type Theme = v.InferOutput<typeof ThemeSchema>

export const getApiFacebookPostsByUriHandler = defineHandler({
  query: v.object({
    uri: v.optional(v.string(), ''),
    'api-version': v.optional(v.string(), '1.0'),
  }),
  response: FacebookPostSchema,
})

export const getApiHomeHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: HomeSchema,
})

export const getApiMinistriesHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: v.array(MinistrySchema),
})

export const getApiMinistriesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: MinistrySchema,
})

export const getApiMinistriesKeyMinisterHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: MinisterSchema,
})

export const getApiNewslettersHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: v.array(NewsletterSchema),
})

export const getApiNewslettersImagesGuidHandler = defineHandler({
  param: v.object({ guid: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: EditionImageSchema,
})

export const getApiNewslettersNewsletterKeyHandler = defineHandler({
  param: v.object({ newsletterKey: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: NewsletterSchema,
})

export const getApiNewslettersNewsletterKeyEditionsEditionKeyHandler = defineHandler({
  param: v.object({ newsletterKey: v.string(), editionKey: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: EditionSchema,
})

export const getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyHandler =
  defineHandler({
    param: v.object({ newsletterKey: v.string(), editionKey: v.string(), articleKey: v.string() }),
    query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
    response: ArticleSchema,
  })

export const getApiPostsHandler = defineHandler({
  query: v.object({
    postKeys: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    'api-version': v.optional(v.string(), '1.0'),
  }),
  response: v.array(PostSchema),
})

export const getApiPostsKeysIndexKindIndexKeyHandler = defineHandler({
  param: v.object({ indexKind: v.string(), indexKey: v.string() }),
  query: v.object({
    postKind: v.optional(v.string(), ''),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    skip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    'api-version': v.optional(v.string(), '1.0'),
  }),
  response: v.array(KeyValuePair2Schema),
})

export const getApiPostsKeysReferenceHandler = defineHandler({
  param: v.object({ reference: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: KeyValuePair2Schema,
})

export const getApiPostsLatestIndexKindIndexKeyHandler = defineHandler({
  param: v.object({ indexKind: v.string(), indexKey: v.string() }),
  query: v.object({
    postKind: v.optional(v.string(), ''),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    skip: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    'api-version': v.optional(v.string(), '1.0'),
  }),
  response: v.array(PostSchema),
})

export const getApiPostsLatestMediaUriMediaTypeHandler = defineHandler({
  param: v.object({ mediaType: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: v.string(),
})

export const getApiPostsKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: PostSchema,
})

export const getApiResourceLinksHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: v.array(ResourceLinkSchema),
})

export const getApiSectorsHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: v.array(SectorSchema),
})

export const getApiSectorsKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: SectorSchema,
})

export const getApiServicesHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: v.array(ServiceSchema),
})

export const getApiServicesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: ServiceSchema,
})

export const getApiSlidesHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: v.array(SlideSchema),
})

export const getApiSlidesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: SlideSchema,
})

export const getApiTagsHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: v.array(TagSchema),
})

export const getApiTagsKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: TagSchema,
})

export const getApiThemesHandler = defineHandler({
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: v.array(ThemeSchema),
})

export const getApiThemesKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.object({ 'api-version': v.optional(v.string(), '1.0') }),
  response: ThemeSchema,
})
