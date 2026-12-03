import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ChangelogSchema = v.object({
  body: v.pipe(v.string(), v.description('Body content of the changelog')),
  hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the changelog')),
  title: v.pipe(v.string(), v.description('Title of the changelog')),
  type: v.optional(v.picklist(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']), ''),
})

export type Changelog = v.InferOutput<typeof ChangelogSchema>

export const CustomPageSchema = v.object({
  body: v.optional(
    v.pipe(v.string(), v.description('Body formatted in Markdown (displayed by default).')),
  ),
  hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the custom page')),
  html: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
      ),
    ),
  ),
  htmlmode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      '**true** if `html` should be displayed, **false** if `body` should be displayed.',
    ),
  ),
  title: v.pipe(v.string(), v.description('Title of the custom page')),
})

export type CustomPage = v.InferOutput<typeof CustomPageSchema>

export const DocSchema = v.object({
  body: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
      ),
    ),
  ),
  category: v.pipe(
    v.string(),
    v.description(
      'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
    ),
  ),
  hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the page')),
  parentDoc: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
      ),
    ),
  ),
  title: v.pipe(v.string(), v.description('Title of the page')),
  type: v.optional(
    v.pipe(
      v.picklist(['basic', 'error', 'link']),
      v.description(
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
      ),
    ),
  ),
})

export type Doc = v.InferOutput<typeof DocSchema>

export const VersionSchema = v.object({
  codename: v.optional(v.pipe(v.string(), v.description('Dubbed name of version'))),
  from: v.pipe(v.string(), v.description('Semantic Version to use as the base fork')),
  is_beta: v.optional(v.boolean(), true),
  is_deprecated: v.optional(
    v.pipe(v.boolean(), v.description('Should this be deprecated? Only allowed in PUT operations')),
  ),
  is_hidden: v.optional(
    v.pipe(v.boolean(), v.description('Should this be publically accessible?')),
  ),
  is_stable: v.optional(v.pipe(v.boolean(), v.description('Should this be the **main** version'))),
  version: v.pipe(v.string(), v.description('Semantic Version')),
})

export type Version = v.InferOutput<typeof VersionSchema>

export const PageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const PerPageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const VersionIdParamsSchema = v.string()
export const XReadmeVersionParamsSchema = v.string()

export const LinkHeaderSchema = v.string()

export const ApiKeySecurityScheme = { scheme: 'basic', type: 'http' }

export const getHandler = defineHandler({})

export const getApiSpecificationHandler = defineHandler({
  query: v.object({
    perPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  header: v.object({ 'x-readme-version': v.string() }),
})

export const postApiSpecificationHandler = defineHandler({
  header: v.object({ 'x-readme-version': v.string() }),
  form: v.partial(v.object({ spec: v.pipe(v.file(), v.description('OpenAPI/Swagger file')) })),
})

export const putApiSpecificationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.partial(v.object({ spec: v.pipe(v.file(), v.description('OpenAPI/Swagger file')) })),
})

export const deleteApiSpecificationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getCategoriesSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.object({ 'x-readme-version': v.string() }),
})

export const getCategoriesSlugDocsHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.object({ 'x-readme-version': v.string() }),
})

export const getChangelogsHandler = defineHandler({
  query: v.object({
    perPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const postChangelogsHandler = defineHandler({ json: ChangelogSchema })

export const getChangelogsSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const putChangelogsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  json: ChangelogSchema,
})

export const deleteChangelogsSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const getCustompagesHandler = defineHandler({
  query: v.object({
    perPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const postCustompagesHandler = defineHandler({ json: CustomPageSchema })

export const getCustompagesSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const putCustompagesSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  json: CustomPageSchema,
})

export const deleteCustompagesSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const postDocsHandler = defineHandler({
  header: v.object({ 'x-readme-version': v.string() }),
  json: DocSchema,
})

export const postDocsSearchHandler = defineHandler({
  query: v.object({ search: v.string() }),
  header: v.object({ 'x-readme-version': v.string() }),
})

export const getDocsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.object({ 'x-readme-version': v.string() }),
})

export const putDocsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.object({ 'x-readme-version': v.string() }),
  json: DocSchema,
})

export const deleteDocsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.object({ 'x-readme-version': v.string() }),
})

export const getErrorsHandler = defineHandler({})

export const postSwaggerHandler = defineHandler({
  form: v.partial(v.object({ swagger: v.pipe(v.file(), v.description('Swagger file')) })),
})

export const putSwaggerIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.partial(v.object({ swagger: v.pipe(v.file(), v.description('Swagger file')) })),
})

export const deleteSwaggerIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getVersionHandler = defineHandler({})

export const postVersionHandler = defineHandler({ json: VersionSchema })

export const getVersionVersionIdHandler = defineHandler({
  param: v.object({ versionId: v.string() }),
})

export const putVersionVersionIdHandler = defineHandler({
  param: v.object({ versionId: v.string() }),
  json: VersionSchema,
})

export const deleteVersionVersionIdHandler = defineHandler({
  param: v.object({ versionId: v.string() }),
})
