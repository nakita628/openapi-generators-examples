import { Type, type Static } from 'typebox'

export const DataModelSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'DataModel' },
)

export type DataModel = Static<typeof DataModelSchema>

export const ArticleSchema = DataModelSchema

export type Article = Static<typeof ArticleSchema>

export const AssetSchema = Type.Object(
  {
    key: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    length: Type.Optional(Type.Integer()),
  },
  { ref: 'Asset' },
)

export type Asset = Static<typeof AssetSchema>

export const DataIndexSchema = DataModelSchema

export type DataIndex = Static<typeof DataIndexSchema>

export const CategorySchema = DataIndexSchema

export type Category = Static<typeof CategorySchema>

export const ContactSchema = Type.Object(
  {
    emailAddress: Type.Optional(Type.String()),
    fullName: Type.Optional(Type.String()),
    mobileNumber: Type.Optional(Type.String()),
    phoneNumber: Type.Optional(Type.String()),
  },
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const DocumentContactSchema = Type.Object(
  { details: Type.Optional(Type.String()), title: Type.Optional(Type.String()) },
  { ref: 'DocumentContact' },
)

export type DocumentContact = Static<typeof DocumentContactSchema>

export const DocumentSchema = Type.Object(
  {
    byline: Type.Optional(Type.String()),
    contacts: Type.Optional(Type.Array(DocumentContactSchema)),
    detailsHtml: Type.Optional(Type.String()),
    headline: Type.Optional(Type.String()),
    languageId: Type.Optional(Type.Integer()),
    pageTitle: Type.Optional(Type.String()),
    subheadline: Type.Optional(Type.String()),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const EditionSchema = DataModelSchema

export type Edition = Static<typeof EditionSchema>

export const EditionImageSchema = DataModelSchema

export type EditionImage = Static<typeof EditionImageSchema>

export const FacebookPostSchema = DataModelSchema

export type FacebookPost = Static<typeof FacebookPostSchema>

export const HomeSchema = DataIndexSchema

export type Home = Static<typeof HomeSchema>

export const KeyValuePair2Schema = Type.Object(
  {
    key: Type.Optional(Type.String({ readOnly: true })),
    value: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'KeyValuePair_2' },
)

export type KeyValuePair2 = Static<typeof KeyValuePair2Schema>

export const MinisterSchema = DataModelSchema

export type Minister = Static<typeof MinisterSchema>

export const ResourceLinkSchema = DataModelSchema

export type ResourceLink = Static<typeof ResourceLinkSchema>

export const MinistrySchema = CategorySchema

export type Ministry = Static<typeof MinistrySchema>

export const NewsletterSchema = DataModelSchema

export type Newsletter = Static<typeof NewsletterSchema>

export const PostSchema = DataModelSchema

export type Post = Static<typeof PostSchema>

export const SectorSchema = CategorySchema

export type Sector = Static<typeof SectorSchema>

export const ServiceSchema = CategorySchema

export type Service = Static<typeof ServiceSchema>

export const SlideSchema = DataModelSchema

export type Slide = Static<typeof SlideSchema>

export const TagSchema = CategorySchema

export type Tag = Static<typeof TagSchema>

export const ThemeSchema = CategorySchema

export type Theme = Static<typeof ThemeSchema>
