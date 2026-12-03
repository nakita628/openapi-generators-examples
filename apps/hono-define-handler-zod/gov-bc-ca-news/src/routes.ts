import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DataModelSchema = z.object({
  key: z.string().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type DataModel = z.infer<typeof DataModelSchema>

export const ArticleSchema = DataModelSchema

export type Article = z.infer<typeof ArticleSchema>

export const AssetSchema = z.object({
  key: z.string().exactOptional(),
  label: z.string().exactOptional(),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Asset = z.infer<typeof AssetSchema>

export const DataIndexSchema = DataModelSchema

export type DataIndex = z.infer<typeof DataIndexSchema>

export const CategorySchema = DataIndexSchema

export type Category = z.infer<typeof CategorySchema>

export const ContactSchema = z.object({
  emailAddress: z.string().exactOptional(),
  fullName: z.string().exactOptional(),
  mobileNumber: z.string().exactOptional(),
  phoneNumber: z.string().exactOptional(),
})

export type Contact = z.infer<typeof ContactSchema>

export const DocumentContactSchema = z.object({
  details: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type DocumentContact = z.infer<typeof DocumentContactSchema>

export const DocumentSchema = z.object({
  byline: z.string().exactOptional(),
  contacts: z.array(DocumentContactSchema).exactOptional(),
  detailsHtml: z.string().exactOptional(),
  headline: z.string().exactOptional(),
  languageId: z.int32().exactOptional(),
  pageTitle: z.string().exactOptional(),
  subheadline: z.string().exactOptional(),
})

export type Document = z.infer<typeof DocumentSchema>

export const EditionSchema = DataModelSchema

export type Edition = z.infer<typeof EditionSchema>

export const EditionImageSchema = DataModelSchema

export type EditionImage = z.infer<typeof EditionImageSchema>

export const FacebookPostSchema = DataModelSchema

export type FacebookPost = z.infer<typeof FacebookPostSchema>

export const HomeSchema = DataIndexSchema

export type Home = z.infer<typeof HomeSchema>

export const KeyValuePair2Schema = z.object({
  key: z.string().meta({ readOnly: true }).exactOptional(),
  value: z.string().meta({ readOnly: true }).exactOptional(),
})

export type KeyValuePair2 = z.infer<typeof KeyValuePair2Schema>

export const MinisterSchema = DataModelSchema

export type Minister = z.infer<typeof MinisterSchema>

export const ResourceLinkSchema = DataModelSchema

export type ResourceLink = z.infer<typeof ResourceLinkSchema>

export const MinistrySchema = CategorySchema

export type Ministry = z.infer<typeof MinistrySchema>

export const NewsletterSchema = DataModelSchema

export type Newsletter = z.infer<typeof NewsletterSchema>

export const PostSchema = DataModelSchema

export type Post = z.infer<typeof PostSchema>

export const SectorSchema = CategorySchema

export type Sector = z.infer<typeof SectorSchema>

export const ServiceSchema = CategorySchema

export type Service = z.infer<typeof ServiceSchema>

export const SlideSchema = DataModelSchema

export type Slide = z.infer<typeof SlideSchema>

export const TagSchema = CategorySchema

export type Tag = z.infer<typeof TagSchema>

export const ThemeSchema = CategorySchema

export type Theme = z.infer<typeof ThemeSchema>

export const getApiFacebookPostsByUriHandler = defineHandler({
  query: z.object({
    uri: z.string().default('').exactOptional(),
    'api-version': z.string().default('1.0'),
  }),
  response: FacebookPostSchema,
})

export const getApiHomeHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: HomeSchema,
})

export const getApiMinistriesHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: z.array(MinistrySchema),
})

export const getApiMinistriesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: MinistrySchema,
})

export const getApiMinistriesKeyMinisterHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: MinisterSchema,
})

export const getApiNewslettersHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: z.array(NewsletterSchema),
})

export const getApiNewslettersImagesGuidHandler = defineHandler({
  param: z.object({ guid: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: EditionImageSchema,
})

export const getApiNewslettersNewsletterKeyHandler = defineHandler({
  param: z.object({ newsletterKey: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: NewsletterSchema,
})

export const getApiNewslettersNewsletterKeyEditionsEditionKeyHandler = defineHandler({
  param: z.object({ newsletterKey: z.string(), editionKey: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: EditionSchema,
})

export const getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyHandler =
  defineHandler({
    param: z.object({ newsletterKey: z.string(), editionKey: z.string(), articleKey: z.string() }),
    query: z.object({ 'api-version': z.string().default('1.0') }),
    response: ArticleSchema,
  })

export const getApiPostsHandler = defineHandler({
  query: z.object({
    postKeys: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'api-version': z.string().default('1.0'),
  }),
  response: z.array(PostSchema),
})

export const getApiPostsKeysIndexKindIndexKeyHandler = defineHandler({
  param: z.object({ indexKind: z.string(), indexKey: z.string() }),
  query: z.object({
    postKind: z.string().default('').exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'api-version': z.string().default('1.0'),
  }),
  response: z.array(KeyValuePair2Schema),
})

export const getApiPostsKeysReferenceHandler = defineHandler({
  param: z.object({ reference: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: KeyValuePair2Schema,
})

export const getApiPostsLatestIndexKindIndexKeyHandler = defineHandler({
  param: z.object({ indexKind: z.string(), indexKey: z.string() }),
  query: z.object({
    postKind: z.string().default('').exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'api-version': z.string().default('1.0'),
  }),
  response: z.array(PostSchema),
})

export const getApiPostsLatestMediaUriMediaTypeHandler = defineHandler({
  param: z.object({ mediaType: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: z.string(),
})

export const getApiPostsKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: PostSchema,
})

export const getApiResourceLinksHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: z.array(ResourceLinkSchema),
})

export const getApiSectorsHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: z.array(SectorSchema),
})

export const getApiSectorsKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: SectorSchema,
})

export const getApiServicesHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: z.array(ServiceSchema),
})

export const getApiServicesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: ServiceSchema,
})

export const getApiSlidesHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: z.array(SlideSchema),
})

export const getApiSlidesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: SlideSchema,
})

export const getApiTagsHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: z.array(TagSchema),
})

export const getApiTagsKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: TagSchema,
})

export const getApiThemesHandler = defineHandler({
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: z.array(ThemeSchema),
})

export const getApiThemesKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ 'api-version': z.string().default('1.0') }),
  response: ThemeSchema,
})
