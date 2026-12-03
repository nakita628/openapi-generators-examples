import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DataModelSchema = type({
  'key?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'DataModel' })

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
}).configure({ ref: 'Asset' })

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
}).configure({ ref: 'Contact' })

export type Contact = typeof ContactSchema.infer

export const DocumentContactSchema = type({ 'details?': 'string', 'title?': 'string' }).configure({
  ref: 'DocumentContact',
})

export type DocumentContact = typeof DocumentContactSchema.infer

export const DocumentSchema = type({
  'byline?': 'string',
  'contacts?': type(DocumentContactSchema).array(),
  'detailsHtml?': 'string',
  'headline?': 'string',
  'languageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageTitle?': 'string',
  'subheadline?': 'string',
}).configure({ ref: 'Document' })

export type Document = typeof DocumentSchema.infer

export const EditionSchema = DataModelSchema

export type Edition = typeof EditionSchema.infer

export const EditionImageSchema = DataModelSchema

export type EditionImage = typeof EditionImageSchema.infer

export const FacebookPostSchema = DataModelSchema

export type FacebookPost = typeof FacebookPostSchema.infer

export const HomeSchema = DataIndexSchema

export type Home = typeof HomeSchema.infer

export const KeyValuePair2Schema = type({ 'key?': 'string', 'value?': 'string' }).configure({
  ref: 'KeyValuePair_2',
})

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
