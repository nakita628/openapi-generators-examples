import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ChangelogSchema = type({
  body: type('string').describe('Body content of the changelog'),
  'hidden?': type('boolean').describe('Visibility of the changelog'),
  title: type('string').describe('Title of the changelog'),
  'type?': "'' | 'added' | 'fixed' | 'improved' | 'deprecated' | 'removed'",
})

export type Changelog = typeof ChangelogSchema.infer

export const CustomPageSchema = type({
  'body?': type('string').describe('Body formatted in Markdown (displayed by default).'),
  'hidden?': type('boolean').describe('Visibility of the custom page'),
  'html?': type('string').describe(
    'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
  ),
  'htmlmode?': type('boolean').describe(
    '**true** if `html` should be displayed, **false** if `body` should be displayed.',
  ),
  title: type('string').describe('Title of the custom page'),
})

export type CustomPage = typeof CustomPageSchema.infer

export const DocSchema = type({
  'body?': type('string').describe(
    'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
  ),
  category: type('string').describe(
    'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
  ),
  'hidden?': type('boolean').describe('Visibility of the page'),
  'parentDoc?': type('string').describe(
    'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
  ),
  title: type('string').describe('Title of the page'),
  'type?': type("'basic' | 'error' | 'link'").describe(
    'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
  ),
})

export type Doc = typeof DocSchema.infer

export const VersionSchema = type({
  'codename?': type('string').describe('Dubbed name of version'),
  from: type('string').describe('Semantic Version to use as the base fork'),
  'is_beta?': 'boolean',
  'is_deprecated?': type('boolean').describe(
    'Should this be deprecated? Only allowed in PUT operations',
  ),
  'is_hidden?': type('boolean').describe('Should this be publically accessible?'),
  'is_stable?': type('boolean').describe('Should this be the **main** version'),
  version: type('string').describe('Semantic Version'),
})

export type Version = typeof VersionSchema.infer

export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1')
export const PerPageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 100')
export const VersionIdParamsSchema = type('string')
export const XReadmeVersionParamsSchema = type('string')

export const LinkHeaderSchema = type('string')

export const ApiKeySecurityScheme = { scheme: 'basic', type: 'http' }

export const getHandler = defineHandler({})

export const getApiSpecificationHandler = defineHandler({
  query: {
    '~standard': type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-readme-version': 'string' })['~standard'] },
})

export const postApiSpecificationHandler = defineHandler({
  header: { '~standard': type({ 'x-readme-version': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'spec?': type('File').describe('OpenAPI/Swagger file') })['~standard'],
  },
})

export const putApiSpecificationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: {
    '~standard': type({ 'spec?': type('File').describe('OpenAPI/Swagger file') })['~standard'],
  },
})

export const deleteApiSpecificationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getCategoriesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version': 'string' })['~standard'] },
})

export const getCategoriesSlugDocsHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version': 'string' })['~standard'] },
})

export const getChangelogsHandler = defineHandler({
  query: {
    '~standard': type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
})

export const postChangelogsHandler = defineHandler({
  json: { '~standard': ChangelogSchema['~standard'] },
})

export const getChangelogsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const putChangelogsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  json: { '~standard': ChangelogSchema['~standard'] },
})

export const deleteChangelogsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getCustompagesHandler = defineHandler({
  query: {
    '~standard': type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
})

export const postCustompagesHandler = defineHandler({
  json: { '~standard': CustomPageSchema['~standard'] },
})

export const getCustompagesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const putCustompagesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  json: { '~standard': CustomPageSchema['~standard'] },
})

export const deleteCustompagesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postDocsHandler = defineHandler({
  header: { '~standard': type({ 'x-readme-version': 'string' })['~standard'] },
  json: { '~standard': DocSchema['~standard'] },
})

export const postDocsSearchHandler = defineHandler({
  query: { '~standard': type({ search: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version': 'string' })['~standard'] },
})

export const getDocsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version': 'string' })['~standard'] },
})

export const putDocsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version': 'string' })['~standard'] },
  json: { '~standard': DocSchema['~standard'] },
})

export const deleteDocsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version': 'string' })['~standard'] },
})

export const getErrorsHandler = defineHandler({})

export const postSwaggerHandler = defineHandler({
  form: { '~standard': type({ 'swagger?': type('File').describe('Swagger file') })['~standard'] },
})

export const putSwaggerIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: { '~standard': type({ 'swagger?': type('File').describe('Swagger file') })['~standard'] },
})

export const deleteSwaggerIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getVersionHandler = defineHandler({})

export const postVersionHandler = defineHandler({
  json: { '~standard': VersionSchema['~standard'] },
})

export const getVersionVersionIdHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string' })['~standard'] },
})

export const putVersionVersionIdHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string' })['~standard'] },
  json: { '~standard': VersionSchema['~standard'] },
})

export const deleteVersionVersionIdHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string' })['~standard'] },
})
