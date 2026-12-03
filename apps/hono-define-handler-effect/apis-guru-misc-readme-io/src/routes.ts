import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ChangelogSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Body content of the changelog' }),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Visibility of the changelog',
  }),
  title: Schema.String.annotate({ description: 'Title of the changelog' }),
  type: Schema.Literals(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']).pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ),
})

export type Changelog = Schema.Schema.Type<typeof ChangelogSchema>

export const CustomPageSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body formatted in Markdown (displayed by default).' }),
  ),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Visibility of the custom page',
  }),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
    }),
  ),
  htmlmode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '**true** if `html` should be displayed, **false** if `body` should be displayed.',
  }),
  title: Schema.String.annotate({ description: 'Title of the custom page' }),
})

export type CustomPage = Schema.Schema.Type<typeof CustomPageSchema>

export const DocSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
    }),
  ),
  category: Schema.String.annotate({
    description:
      'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
  }),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Visibility of the page',
  }),
  parentDoc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
    }),
  ),
  title: Schema.String.annotate({ description: 'Title of the page' }),
  type: Schema.optionalKey(
    Schema.Literals(['basic', 'error', 'link']).annotate({
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
    }),
  ),
})

export type Doc = Schema.Schema.Type<typeof DocSchema>

export const VersionSchema = Schema.Struct({
  codename: Schema.optionalKey(Schema.String.annotate({ description: 'Dubbed name of version' })),
  from: Schema.String.annotate({ description: 'Semantic Version to use as the base fork' }),
  is_beta: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  is_deprecated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should this be deprecated? Only allowed in PUT operations',
    }),
  ),
  is_hidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should this be publically accessible?' }),
  ),
  is_stable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should this be the **main** version' }),
  ),
  version: Schema.String.annotate({ description: 'Semantic Version' }),
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const PerPageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const VersionIdParamsSchema = Schema.String
export const XReadmeVersionParamsSchema = Schema.String

export const LinkHeaderSchema = Schema.String

export const ApiKeySecurityScheme = { scheme: 'basic', type: 'http' }

export const getHandler = defineHandler({})

export const getApiSpecificationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
})

export const postApiSpecificationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      spec: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'OpenAPI/Swagger file' }),
      ),
    }),
  ),
})

export const putApiSpecificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      spec: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'OpenAPI/Swagger file' }),
      ),
    }),
  ),
})

export const deleteApiSpecificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getCategoriesSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
})

export const getCategoriesSlugDocsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
})

export const getChangelogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const postChangelogsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangelogSchema),
})

export const getChangelogsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const putChangelogsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  json: Schema.toStandardSchemaV1(ChangelogSchema),
})

export const deleteChangelogsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getCustompagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const postCustompagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomPageSchema),
})

export const getCustompagesSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const putCustompagesSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomPageSchema),
})

export const deleteCustompagesSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postDocsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
  json: Schema.toStandardSchemaV1(DocSchema),
})

export const postDocsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
})

export const getDocsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
})

export const putDocsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
  json: Schema.toStandardSchemaV1(DocSchema),
})

export const deleteDocsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-readme-version': Schema.String })),
})

export const getErrorsHandler = defineHandler({})

export const postSwaggerHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      swagger: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'Swagger file' }),
      ),
    }),
  ),
})

export const putSwaggerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      swagger: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'Swagger file' }),
      ),
    }),
  ),
})

export const deleteSwaggerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getVersionHandler = defineHandler({})

export const postVersionHandler = defineHandler({ json: Schema.toStandardSchemaV1(VersionSchema) })

export const getVersionVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })),
})

export const putVersionVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })),
  json: Schema.toStandardSchemaV1(VersionSchema),
})

export const deleteVersionVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })),
})
