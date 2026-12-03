import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ChangelogSchema = v.pipe(
  v.object({
    body: v.pipe(v.string(), v.description('Body content of the changelog')),
    hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the changelog')),
    title: v.pipe(v.string(), v.description('Title of the changelog')),
    type: v.optional(v.picklist(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']), ''),
  }),
  v.metadata({ ref: 'Changelog' }),
)

export type Changelog = v.InferOutput<typeof ChangelogSchema>

export const CustomPageSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CustomPage' }),
)

export type CustomPage = v.InferOutput<typeof CustomPageSchema>

export const DocSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Doc' }),
)

export type Doc = v.InferOutput<typeof DocSchema>

export const VersionSchema = v.pipe(
  v.object({
    codename: v.optional(v.pipe(v.string(), v.description('Dubbed name of version'))),
    from: v.pipe(v.string(), v.description('Semantic Version to use as the base fork')),
    is_beta: v.optional(v.boolean(), true),
    is_deprecated: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Should this be deprecated? Only allowed in PUT operations'),
      ),
    ),
    is_hidden: v.optional(
      v.pipe(v.boolean(), v.description('Should this be publically accessible?')),
    ),
    is_stable: v.optional(
      v.pipe(v.boolean(), v.description('Should this be the **main** version')),
    ),
    version: v.pipe(v.string(), v.description('Semantic Version')),
  }),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const PageParamsSchema = resolver(
  v.pipe(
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
)
export const PerPageParamsSchema = resolver(
  v.pipe(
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
)
export const VersionIdParamsSchema = resolver(v.string())
export const XReadmeVersionParamsSchema = resolver(v.string())

export const LinkHeaderSchema = resolver(v.string())

export const ApiKeySecurityScheme = { scheme: 'basic', type: 'http' }
