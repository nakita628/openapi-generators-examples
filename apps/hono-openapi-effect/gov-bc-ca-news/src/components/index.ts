import { Schema, SchemaTransformation } from 'effect'

export const DataModelSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'DataModel' })

export type DataModel = Schema.Schema.Type<typeof DataModelSchema>

export const ArticleSchema = DataModelSchema

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const AssetSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  length: Schema.optionalKey(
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
}).annotate({ identifier: 'Asset' })

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const DataIndexSchema = DataModelSchema

export type DataIndex = Schema.Schema.Type<typeof DataIndexSchema>

export const CategorySchema = DataIndexSchema

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const ContactSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(Schema.String),
  fullName: Schema.optionalKey(Schema.String),
  mobileNumber: Schema.optionalKey(Schema.String),
  phoneNumber: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Contact' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const DocumentContactSchema = Schema.Struct({
  details: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DocumentContact' })

export type DocumentContact = Schema.Schema.Type<typeof DocumentContactSchema>

export const DocumentSchema = Schema.Struct({
  byline: Schema.optionalKey(Schema.String),
  contacts: Schema.optionalKey(Schema.Array(DocumentContactSchema)),
  detailsHtml: Schema.optionalKey(Schema.String),
  headline: Schema.optionalKey(Schema.String),
  languageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageTitle: Schema.optionalKey(Schema.String),
  subheadline: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const EditionSchema = DataModelSchema

export type Edition = Schema.Schema.Type<typeof EditionSchema>

export const EditionImageSchema = DataModelSchema

export type EditionImage = Schema.Schema.Type<typeof EditionImageSchema>

export const FacebookPostSchema = DataModelSchema

export type FacebookPost = Schema.Schema.Type<typeof FacebookPostSchema>

export const HomeSchema = DataIndexSchema

export type Home = Schema.Schema.Type<typeof HomeSchema>

export const KeyValuePair2Schema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  value: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ identifier: 'KeyValuePair_2' })

export type KeyValuePair2 = Schema.Schema.Type<typeof KeyValuePair2Schema>

export const MinisterSchema = DataModelSchema

export type Minister = Schema.Schema.Type<typeof MinisterSchema>

export const ResourceLinkSchema = DataModelSchema

export type ResourceLink = Schema.Schema.Type<typeof ResourceLinkSchema>

export const MinistrySchema = CategorySchema

export type Ministry = Schema.Schema.Type<typeof MinistrySchema>

export const NewsletterSchema = DataModelSchema

export type Newsletter = Schema.Schema.Type<typeof NewsletterSchema>

export const PostSchema = DataModelSchema

export type Post = Schema.Schema.Type<typeof PostSchema>

export const SectorSchema = CategorySchema

export type Sector = Schema.Schema.Type<typeof SectorSchema>

export const ServiceSchema = CategorySchema

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const SlideSchema = DataModelSchema

export type Slide = Schema.Schema.Type<typeof SlideSchema>

export const TagSchema = CategorySchema

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const ThemeSchema = CategorySchema

export type Theme = Schema.Schema.Type<typeof ThemeSchema>
