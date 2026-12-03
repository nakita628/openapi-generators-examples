import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ChangelogSchema = z.object({
  body: z.string().meta({ description: 'Body content of the changelog' }),
  hidden: z
    .boolean()
    .default(true)
    .meta({ description: 'Visibility of the changelog' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the changelog' }),
  type: z
    .enum(['', 'added', 'fixed', 'improved', 'deprecated', 'removed'])
    .default('')
    .exactOptional(),
})

export type Changelog = z.infer<typeof ChangelogSchema>

export const CustomPageSchema = z.object({
  body: z
    .string()
    .meta({ description: 'Body formatted in Markdown (displayed by default).' })
    .exactOptional(),
  hidden: z
    .boolean()
    .default(true)
    .meta({ description: 'Visibility of the custom page' })
    .exactOptional(),
  html: z
    .string()
    .meta({
      description: 'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
    })
    .exactOptional(),
  htmlmode: z
    .boolean()
    .default(false)
    .meta({
      description:
        '**true** if `html` should be displayed, **false** if `body` should be displayed.',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the custom page' }),
})

export type CustomPage = z.infer<typeof CustomPageSchema>

export const DocSchema = z.object({
  body: z
    .string()
    .meta({
      description:
        'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
    })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description:
        'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
    }),
  hidden: z.boolean().default(true).meta({ description: 'Visibility of the page' }).exactOptional(),
  parentDoc: z
    .string()
    .meta({
      description:
        'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the page' }),
  type: z
    .enum(['basic', 'error', 'link'])
    .meta({
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
    })
    .exactOptional(),
})

export type Doc = z.infer<typeof DocSchema>

export const VersionSchema = z.object({
  codename: z.string().meta({ description: 'Dubbed name of version' }).exactOptional(),
  from: z.string().meta({ description: 'Semantic Version to use as the base fork' }),
  is_beta: z.boolean().default(true).exactOptional(),
  is_deprecated: z
    .boolean()
    .meta({ description: 'Should this be deprecated? Only allowed in PUT operations' })
    .exactOptional(),
  is_hidden: z
    .boolean()
    .meta({ description: 'Should this be publically accessible?' })
    .exactOptional(),
  is_stable: z
    .boolean()
    .meta({ description: 'Should this be the **main** version' })
    .exactOptional(),
  version: z.string().meta({ description: 'Semantic Version' }),
})

export type Version = z.infer<typeof VersionSchema>

export const PageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1),
  )
  .default(1)
export const PerPageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(10)
export const VersionIdParamsSchema = z.string()
export const XReadmeVersionParamsSchema = z.string()

export const LinkHeaderSchema = z.string()

export const ApiKeySecurityScheme = { scheme: 'basic', type: 'http' }

export const getHandler = defineHandler({})

export const getApiSpecificationHandler = defineHandler({
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  header: z.object({ 'x-readme-version': z.string() }),
})

export const postApiSpecificationHandler = defineHandler({
  header: z.object({ 'x-readme-version': z.string() }),
  form: z.object({ spec: z.file().meta({ description: 'OpenAPI/Swagger file' }).exactOptional() }),
})

export const putApiSpecificationIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z.object({ spec: z.file().meta({ description: 'OpenAPI/Swagger file' }).exactOptional() }),
})

export const deleteApiSpecificationIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getCategoriesSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string() }),
})

export const getCategoriesSlugDocsHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string() }),
})

export const getChangelogsHandler = defineHandler({
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const postChangelogsHandler = defineHandler({ json: ChangelogSchema })

export const getChangelogsSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const putChangelogsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  json: ChangelogSchema,
})

export const deleteChangelogsSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const getCustompagesHandler = defineHandler({
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const postCustompagesHandler = defineHandler({ json: CustomPageSchema })

export const getCustompagesSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const putCustompagesSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  json: CustomPageSchema,
})

export const deleteCustompagesSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const postDocsHandler = defineHandler({
  header: z.object({ 'x-readme-version': z.string() }),
  json: DocSchema,
})

export const postDocsSearchHandler = defineHandler({
  query: z.object({ search: z.string() }),
  header: z.object({ 'x-readme-version': z.string() }),
})

export const getDocsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string() }),
})

export const putDocsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string() }),
  json: DocSchema,
})

export const deleteDocsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string() }),
})

export const getErrorsHandler = defineHandler({})

export const postSwaggerHandler = defineHandler({
  form: z.object({ swagger: z.file().meta({ description: 'Swagger file' }).exactOptional() }),
})

export const putSwaggerIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z.object({ swagger: z.file().meta({ description: 'Swagger file' }).exactOptional() }),
})

export const deleteSwaggerIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getVersionHandler = defineHandler({})

export const postVersionHandler = defineHandler({ json: VersionSchema })

export const getVersionVersionIdHandler = defineHandler({
  param: z.object({ versionId: z.string() }),
})

export const putVersionVersionIdHandler = defineHandler({
  param: z.object({ versionId: z.string() }),
  json: VersionSchema,
})

export const deleteVersionVersionIdHandler = defineHandler({
  param: z.object({ versionId: z.string() }),
})
