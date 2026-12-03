import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DataModelSchema = type({
  'key?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DataModel = typeof DataModelSchema.infer

export const ArticleSchema = DataModelSchema

export type Article = typeof ArticleSchema.infer

export const AssetSchema = type({
  'key?': 'string',
  'label?': 'string',
  'length?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Asset = typeof AssetSchema.infer

export const DataIndexSchema = DataModelSchema

export type DataIndex = typeof DataIndexSchema.infer

export const CategorySchema = DataIndexSchema

export type Category = typeof CategorySchema.infer

export const ContactSchema = type({
  'emailAddress?': 'string',
  'fullName?': 'string',
  'mobileNumber?': 'string',
  'phoneNumber?': 'string',
})

export type Contact = typeof ContactSchema.infer

export const DocumentContactSchema = type({ 'details?': 'string', 'title?': 'string' })

export type DocumentContact = typeof DocumentContactSchema.infer

export const DocumentSchema = type({
  'byline?': 'string',
  'contacts?': type(DocumentContactSchema).array(),
  'detailsHtml?': 'string',
  'headline?': 'string',
  'languageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageTitle?': 'string',
  'subheadline?': 'string',
})

export type Document = typeof DocumentSchema.infer

export const EditionSchema = DataModelSchema

export type Edition = typeof EditionSchema.infer

export const EditionImageSchema = DataModelSchema

export type EditionImage = typeof EditionImageSchema.infer

export const FacebookPostSchema = DataModelSchema

export type FacebookPost = typeof FacebookPostSchema.infer

export const HomeSchema = DataIndexSchema

export type Home = typeof HomeSchema.infer

export const KeyValuePair2Schema = type({ 'key?': 'string', 'value?': 'string' })

export type KeyValuePair2 = typeof KeyValuePair2Schema.infer

export const MinisterSchema = DataModelSchema

export type Minister = typeof MinisterSchema.infer

export const ResourceLinkSchema = DataModelSchema

export type ResourceLink = typeof ResourceLinkSchema.infer

export const MinistrySchema = CategorySchema

export type Ministry = typeof MinistrySchema.infer

export const NewsletterSchema = DataModelSchema

export type Newsletter = typeof NewsletterSchema.infer

export const PostSchema = DataModelSchema

export type Post = typeof PostSchema.infer

export const SectorSchema = CategorySchema

export type Sector = typeof SectorSchema.infer

export const ServiceSchema = CategorySchema

export type Service = typeof ServiceSchema.infer

export const SlideSchema = DataModelSchema

export type Slide = typeof SlideSchema.infer

export const TagSchema = CategorySchema

export type Tag = typeof TagSchema.infer

export const ThemeSchema = CategorySchema

export type Theme = typeof ThemeSchema.infer

export const getApiFacebookPostsByUriHandler = defineHandler({
  query: { '~standard': type({ 'uri?': 'string', 'api-version': 'string' })['~standard'] },
  response: { '~standard': FacebookPostSchema['~standard'] },
})

export const getApiHomeHandler = defineHandler({
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': HomeSchema['~standard'] },
})

export const getApiMinistriesHandler = defineHandler({
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': type(MinistrySchema).array()['~standard'] },
})

export const getApiMinistriesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': MinistrySchema['~standard'] },
})

export const getApiMinistriesKeyMinisterHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': MinisterSchema['~standard'] },
})

export const getApiNewslettersHandler = defineHandler({
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': type(NewsletterSchema).array()['~standard'] },
})

export const getApiNewslettersImagesGuidHandler = defineHandler({
  param: { '~standard': type({ guid: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': EditionImageSchema['~standard'] },
})

export const getApiNewslettersNewsletterKeyHandler = defineHandler({
  param: { '~standard': type({ newsletterKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': NewsletterSchema['~standard'] },
})

export const getApiNewslettersNewsletterKeyEditionsEditionKeyHandler = defineHandler({
  param: { '~standard': type({ newsletterKey: 'string', editionKey: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': EditionSchema['~standard'] },
})

export const getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyHandler =
  defineHandler({
    param: {
      '~standard': type({ newsletterKey: 'string', editionKey: 'string', articleKey: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
    response: { '~standard': ArticleSchema['~standard'] },
  })

export const getApiPostsHandler = defineHandler({
  query: {
    '~standard': type({
      'postKeys?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'api-version': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PostSchema).array()['~standard'] },
})

export const getApiPostsKeysIndexKindIndexKeyHandler = defineHandler({
  param: { '~standard': type({ indexKind: 'string', indexKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'postKind?': 'string',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'api-version': 'string',
    })['~standard'],
  },
  response: { '~standard': type(KeyValuePair2Schema).array()['~standard'] },
})

export const getApiPostsKeysReferenceHandler = defineHandler({
  param: { '~standard': type({ reference: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': KeyValuePair2Schema['~standard'] },
})

export const getApiPostsLatestIndexKindIndexKeyHandler = defineHandler({
  param: { '~standard': type({ indexKind: 'string', indexKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'postKind?': 'string',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'api-version': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PostSchema).array()['~standard'] },
})

export const getApiPostsLatestMediaUriMediaTypeHandler = defineHandler({
  param: { '~standard': type({ mediaType: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiPostsKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': PostSchema['~standard'] },
})

export const getApiResourceLinksHandler = defineHandler({
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': type(ResourceLinkSchema).array()['~standard'] },
})

export const getApiSectorsHandler = defineHandler({
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': type(SectorSchema).array()['~standard'] },
})

export const getApiSectorsKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': SectorSchema['~standard'] },
})

export const getApiServicesHandler = defineHandler({
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': type(ServiceSchema).array()['~standard'] },
})

export const getApiServicesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': ServiceSchema['~standard'] },
})

export const getApiSlidesHandler = defineHandler({
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': type(SlideSchema).array()['~standard'] },
})

export const getApiSlidesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': SlideSchema['~standard'] },
})

export const getApiTagsHandler = defineHandler({
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': type(TagSchema).array()['~standard'] },
})

export const getApiTagsKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getApiThemesHandler = defineHandler({
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': type(ThemeSchema).array()['~standard'] },
})

export const getApiThemesKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: { '~standard': type({ 'api-version': 'string' })['~standard'] },
  response: { '~standard': ThemeSchema['~standard'] },
})
