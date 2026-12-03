import * as v from 'valibot'

export const DataModelSchema = v.pipe(
  v.partial(
    v.object({
      key: v.string(),
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DataModel' }),
)

export type DataModel = v.InferOutput<typeof DataModelSchema>

export const ArticleSchema = DataModelSchema

export type Article = v.InferOutput<typeof ArticleSchema>

export const AssetSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Asset' }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const DataIndexSchema = DataModelSchema

export type DataIndex = v.InferOutput<typeof DataIndexSchema>

export const CategorySchema = DataIndexSchema

export type Category = v.InferOutput<typeof CategorySchema>

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.string(),
      fullName: v.string(),
      mobileNumber: v.string(),
      phoneNumber: v.string(),
    }),
  ),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const DocumentContactSchema = v.pipe(
  v.partial(v.object({ details: v.string(), title: v.string() })),
  v.metadata({ ref: 'DocumentContact' }),
)

export type DocumentContact = v.InferOutput<typeof DocumentContactSchema>

export const DocumentSchema = v.pipe(
  v.partial(
    v.object({
      byline: v.string(),
      contacts: v.array(DocumentContactSchema),
      detailsHtml: v.string(),
      headline: v.string(),
      languageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pageTitle: v.string(),
      subheadline: v.string(),
    }),
  ),
  v.metadata({ ref: 'Document' }),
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

export const KeyValuePair2Schema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.metadata({ readOnly: true })),
      value: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'KeyValuePair_2' }),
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
