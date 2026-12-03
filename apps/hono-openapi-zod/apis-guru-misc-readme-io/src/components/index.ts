import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ChangelogSchema = z
  .object({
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
  .meta({ ref: 'Changelog' })

export type Changelog = z.infer<typeof ChangelogSchema>

export const CustomPageSchema = z
  .object({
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
        description:
          'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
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
  .meta({ ref: 'CustomPage' })

export type CustomPage = z.infer<typeof CustomPageSchema>

export const DocSchema = z
  .object({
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
    hidden: z
      .boolean()
      .default(true)
      .meta({ description: 'Visibility of the page' })
      .exactOptional(),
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
  .meta({ ref: 'Doc' })

export type Doc = z.infer<typeof DocSchema>

export const VersionSchema = z
  .object({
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
  .meta({ ref: 'Version' })

export type Version = z.infer<typeof VersionSchema>

export const PageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    )
    .default(1),
)
export const PerPageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(10),
)
export const VersionIdParamsSchema = resolver(z.string())
export const XReadmeVersionParamsSchema = resolver(z.string())

export const LinkHeaderSchema = resolver(z.string())

export const ApiKeySecurityScheme = { scheme: 'basic', type: 'http' }
