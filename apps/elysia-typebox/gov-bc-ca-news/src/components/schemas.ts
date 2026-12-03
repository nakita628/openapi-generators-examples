import { t } from 'elysia'

export const DataModelSchema = t.Object({
  key: t.Optional(t.String()),
  timestamp: t.Optional(t.Date()),
})

export const ArticleSchema = DataModelSchema

export const AssetSchema = t.Object({
  key: t.Optional(t.String()),
  label: t.Optional(t.String()),
  length: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DataIndexSchema = DataModelSchema

export const CategorySchema = DataIndexSchema

export const ContactSchema = t.Object({
  emailAddress: t.Optional(t.String()),
  fullName: t.Optional(t.String()),
  mobileNumber: t.Optional(t.String()),
  phoneNumber: t.Optional(t.String()),
})

export const DocumentContactSchema = t.Object({
  details: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const DocumentSchema = t.Object({
  byline: t.Optional(t.String()),
  contacts: t.Optional(t.Array(DocumentContactSchema)),
  detailsHtml: t.Optional(t.String()),
  headline: t.Optional(t.String()),
  languageId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  pageTitle: t.Optional(t.String()),
  subheadline: t.Optional(t.String()),
})

export const EditionSchema = DataModelSchema

export const EditionImageSchema = DataModelSchema

export const FacebookPostSchema = DataModelSchema

export const HomeSchema = DataIndexSchema

export const KeyValuePair2Schema = t.Object({
  key: t.ReadonlyOptional(t.String({ readOnly: true })),
  value: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const MinisterSchema = DataModelSchema

export const ResourceLinkSchema = DataModelSchema

export const MinistrySchema = CategorySchema

export const NewsletterSchema = DataModelSchema

export const PostSchema = DataModelSchema

export const SectorSchema = CategorySchema

export const ServiceSchema = CategorySchema

export const SlideSchema = DataModelSchema

export const TagSchema = CategorySchema

export const ThemeSchema = CategorySchema
