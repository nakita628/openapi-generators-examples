import * as z from 'zod'

export const DataModelSchema = z
  .object({
    key: z.string().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'DataModel' })

export type DataModel = z.infer<typeof DataModelSchema>

export const ArticleSchema = DataModelSchema

export type Article = z.infer<typeof ArticleSchema>

export const AssetSchema = z
  .object({
    key: z.string().exactOptional(),
    label: z.string().exactOptional(),
    length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Asset' })

export type Asset = z.infer<typeof AssetSchema>

export const DataIndexSchema = DataModelSchema

export type DataIndex = z.infer<typeof DataIndexSchema>

export const CategorySchema = DataIndexSchema

export type Category = z.infer<typeof CategorySchema>

export const ContactSchema = z
  .object({
    emailAddress: z.string().exactOptional(),
    fullName: z.string().exactOptional(),
    mobileNumber: z.string().exactOptional(),
    phoneNumber: z.string().exactOptional(),
  })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const DocumentContactSchema = z
  .object({ details: z.string().exactOptional(), title: z.string().exactOptional() })
  .meta({ ref: 'DocumentContact' })

export type DocumentContact = z.infer<typeof DocumentContactSchema>

export const DocumentSchema = z
  .object({
    byline: z.string().exactOptional(),
    contacts: z.array(DocumentContactSchema).exactOptional(),
    detailsHtml: z.string().exactOptional(),
    headline: z.string().exactOptional(),
    languageId: z.int32().exactOptional(),
    pageTitle: z.string().exactOptional(),
    subheadline: z.string().exactOptional(),
  })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const EditionSchema = DataModelSchema

export type Edition = z.infer<typeof EditionSchema>

export const EditionImageSchema = DataModelSchema

export type EditionImage = z.infer<typeof EditionImageSchema>

export const FacebookPostSchema = DataModelSchema

export type FacebookPost = z.infer<typeof FacebookPostSchema>

export const HomeSchema = DataIndexSchema

export type Home = z.infer<typeof HomeSchema>

export const KeyValuePair2Schema = z
  .object({
    key: z.string().meta({ readOnly: true }).exactOptional(),
    value: z.string().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'KeyValuePair_2' })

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
