import { t } from 'elysia'

export const ChangelogSchema = t.Object({
  body: t.String({ description: 'Body content of the changelog' }),
  hidden: t.Optional(t.Boolean({ description: 'Visibility of the changelog', default: true })),
  title: t.String({ description: 'Title of the changelog' }),
  type: t.Optional(
    t.UnionEnum(['', 'added', 'fixed', 'improved', 'deprecated', 'removed'], { default: '' }),
  ),
})

export const CustomPageSchema = t.Object({
  body: t.Optional(t.String({ description: 'Body formatted in Markdown (displayed by default).' })),
  hidden: t.Optional(t.Boolean({ description: 'Visibility of the custom page', default: true })),
  html: t.Optional(
    t.String({
      description: 'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
    }),
  ),
  htmlmode: t.Optional(
    t.Boolean({
      description:
        '**true** if `html` should be displayed, **false** if `body` should be displayed.',
      default: false,
    }),
  ),
  title: t.String({ description: 'Title of the custom page' }),
})

export const DocSchema = t.Object({
  body: t.Optional(
    t.String({
      description:
        'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
    }),
  ),
  category: t.String({
    description:
      'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
  }),
  hidden: t.Optional(t.Boolean({ description: 'Visibility of the page', default: true })),
  parentDoc: t.Optional(
    t.String({
      description:
        'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
    }),
  ),
  title: t.String({ description: 'Title of the page' }),
  type: t.Optional(
    t.UnionEnum(['basic', 'error', 'link'], {
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
      default: undefined,
    }),
  ),
})

export const VersionSchema = t.Object({
  codename: t.Optional(t.String({ description: 'Dubbed name of version' })),
  from: t.String({ description: 'Semantic Version to use as the base fork' }),
  is_beta: t.Optional(t.Boolean({ default: true })),
  is_deprecated: t.Optional(
    t.Boolean({ description: 'Should this be deprecated? Only allowed in PUT operations' }),
  ),
  is_hidden: t.Optional(t.Boolean({ description: 'Should this be publically accessible?' })),
  is_stable: t.Optional(t.Boolean({ description: 'Should this be the **main** version' })),
  version: t.String({ description: 'Semantic Version' }),
})
