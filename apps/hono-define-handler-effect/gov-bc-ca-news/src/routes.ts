import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DataModelSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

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
})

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
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const DocumentContactSchema = Schema.Struct({
  details: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
})

export type DocumentContact = Schema.Schema.Type<typeof DocumentContactSchema>

export const DocumentSchema = Schema.Struct({
  byline: Schema.optionalKey(Schema.String),
  contacts: Schema.optionalKey(Schema.Array(DocumentContactSchema)),
  detailsHtml: Schema.optionalKey(Schema.String),
  headline: Schema.optionalKey(Schema.String),
  languageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pageTitle: Schema.optionalKey(Schema.String),
  subheadline: Schema.optionalKey(Schema.String),
})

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
})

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

export const getApiFacebookPostsByUriHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uri: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(FacebookPostSchema),
})

export const getApiHomeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(HomeSchema),
})

export const getApiMinistriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MinistrySchema)),
})

export const getApiMinistriesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MinistrySchema),
})

export const getApiMinistriesKeyMinisterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MinisterSchema),
})

export const getApiNewslettersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsletterSchema)),
})

export const getApiNewslettersImagesGuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditionImageSchema),
})

export const getApiNewslettersNewsletterKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ newsletterKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(NewsletterSchema),
})

export const getApiNewslettersNewsletterKeyEditionsEditionKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ newsletterKey: Schema.String, editionKey: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditionSchema),
})

export const getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        newsletterKey: Schema.String,
        editionKey: Schema.String,
        articleKey: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
      }),
    ),
    response: Schema.toStandardSchemaV1(ArticleSchema),
  })

export const getApiPostsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      postKeys: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PostSchema)),
})

export const getApiPostsKeysIndexKindIndexKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ indexKind: Schema.String, indexKey: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      postKind: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KeyValuePair2Schema)),
})

export const getApiPostsKeysReferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reference: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(KeyValuePair2Schema),
})

export const getApiPostsLatestIndexKindIndexKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ indexKind: Schema.String, indexKey: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      postKind: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      skip: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PostSchema)),
})

export const getApiPostsLatestMediaUriMediaTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mediaType: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiPostsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PostSchema),
})

export const getApiResourceLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ResourceLinkSchema)),
})

export const getApiSectorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SectorSchema)),
})

export const getApiSectorsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SectorSchema),
})

export const getApiServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)),
})

export const getApiServicesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const getApiSlidesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SlideSchema)),
})

export const getApiSlidesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SlideSchema),
})

export const getApiTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const getApiTagsKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getApiThemesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ThemeSchema)),
})

export const getApiThemesKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThemeSchema),
})
