import { t } from 'elysia'

export const AuthArgumentSchema = t.Object({
  hash: t.String({ description: 'Authorization hash' }),
})

export const CategoryV3ItemSchema = t.Object({
  category_code: t.Optional(t.String()),
  category_name: t.Optional(t.String()),
  subcategory: t.Optional(t.Array(t.Unknown())),
})

export const CollectionWebFontTaskArgumentsSchema = t.Object({
  arguments: t.Optional(
    t.Object({
      collection: t.String({ description: 'collection identifier' }),
      css_prefix: t.Optional(
        t.String({ description: 'prefix for CSS rules, used to generate LESS/SCSS' }),
      ),
      css_rules_case: t.Optional(
        t.UnionEnum(['lowercase', 'as_is'], {
          description: 'glyph names conversion rule',
          default: undefined,
        }),
      ),
      css_selector: t.Optional(
        t.String({
          description:
            'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
        }),
      ),
      font_name: t.String({ description: 'name of iconic webfont' }),
    }),
  ),
})

export const CompactCategoryV3ItemSchema = t.Object({ api_code: t.String(), name: t.String() })

export const CompactIconV3ItemSchema = t.Object({
  category: t.Optional(t.String()),
  common_icon_id: t.Number({
    description:
      'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
  }),
  created: t.String({ description: 'date (ISO8601 format) of icon was published' }),
  features: t.Object(
    {
      bitmap: t.Number({
        description: '"Could user use images in bitmap / raster formats in any size ?"',
      }),
      nolink: t.Number({ description: '"Could user use images without any link to Icons8 ?"' }),
      vector: t.Number({ description: '"Could user use images in vector formats ?"' }),
    },
    {
      description:
        'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
    },
  ),
  id: t.Number({ description: 'unique icon identifier' }),
  name: t.String({ description: 'icon name' }),
  platform_code: t.String({ description: 'icon style' }),
  share: t.Optional(
    t.Object(
      {
        png: t.Optional(
          t.Array(t.Unknown(), { description: 'some raster images for share the icon' }),
        ),
        url: t.Optional(t.String({ description: 'short URL to use in twitter' })),
      },
      { description: 'internal service attribute; some links to spread the world' },
    ),
  ),
  subcategory: t.Optional(t.Object({ api_code: t.String(), name: t.String() })),
  svg: t.String({ description: 'plain SVG content of icon' }),
  url: t.Optional(
    t.String({
      description:
        'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
    }),
  ),
  vector: t.Optional(
    t.Object(
      {
        eps: t.Optional(t.String({ description: 'absolute URL to file in EPS format' })),
        pdf: t.Optional(t.String({ description: 'absolute URL to file in PDF format' })),
        'svg-editable': t.Optional(t.String({ description: 'absolute URL to original SVG file' })),
        'svg-simplified': t.Optional(
          t.String({ description: 'absolute URL to compressed and simplified SVG file' }),
        ),
      },
      {
        description:
          "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
      },
    ),
  ),
})

export const IconV3ItemSchema = t.Intersect([
  CompactIconV3ItemSchema,
  t.Object({
    category: t.Optional(t.String()),
    common_icon_id: t.Number({
      description:
        'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
    }),
    created: t.String({ description: 'date (ISO8601 format) of icon was published' }),
    features: t.Object(
      {
        bitmap: t.Number({
          description: '"Could user use images in bitmap / raster formats in any size ?"',
        }),
        nolink: t.Number({ description: '"Could user use images without any link to Icons8 ?"' }),
        vector: t.Number({ description: '"Could user use images in vector formats ?"' }),
      },
      {
        description:
          'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
      },
    ),
    id: t.Number({ description: 'unique icon identifier' }),
    name: t.String({ description: 'icon name' }),
    platform_code: t.String({ description: 'icon style' }),
    share: t.Optional(
      t.Object(
        {
          png: t.Optional(
            t.Array(t.Unknown(), { description: 'some raster images for share the icon' }),
          ),
          url: t.Optional(t.String({ description: 'short URL to use in twitter' })),
        },
        { description: 'internal service attribute; some links to spread the world' },
      ),
    ),
    subcategory: t.Optional(t.Object({ api_code: t.String(), name: t.String() })),
    svg: t.String({ description: 'plain SVG content of icon' }),
    url: t.Optional(
      t.String({
        description:
          'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
      }),
    ),
    vector: t.Optional(
      t.Object(
        {
          eps: t.Optional(t.String({ description: 'absolute URL to file in EPS format' })),
          pdf: t.Optional(t.String({ description: 'absolute URL to file in PDF format' })),
          'svg-editable': t.Optional(
            t.String({ description: 'absolute URL to original SVG file' }),
          ),
          'svg-simplified': t.Optional(
            t.String({ description: 'absolute URL to compressed and simplified SVG file' }),
          ),
        },
        {
          description:
            "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
        },
      ),
    ),
  }),
])

export const MetaSchema = t.Unknown()

export const SearchSchema = t.Unknown()

export const TaskErrorSchema = t.Object({
  code: t.UnionEnum(
    [
      'json_not_valid',
      'auth_required',
      'auth_failed',
      'access_denied',
      'io_fail',
      'database_fail',
      'argument_is_missed',
      'argument_is_wrong',
      'paid_feature',
      'not_possible',
    ],
    { description: 'error code', default: undefined },
  ),
  description: t.String({ description: 'human readable error message' }),
})

export const TaskResultSchema = t.Object({
  description: t.Optional(t.String({ description: 'human readable description' })),
  id: t.String({ description: 'task identifier' }),
  results: t.Optional(
    t.Object({ zip: t.Optional(t.String({ description: 'URL to webfont files in ZIP format' })) }),
  ),
  status: t.UnionEnum(['`preparing+', 'idle', 'in_progress', 'timeout', 'complete', 'failed'], {
    description: 'task status',
    default: undefined,
  }),
  type: t.UnionEnum(['create_web_font', 'create_svg_set'], {
    description: 'task type',
    default: undefined,
  }),
})

export const TotalV3ItemSchema = t.Object({
  api_code: t.UnionEnum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office'], {
    description: 'icons style code; in other places it named `plarform` or `platform_api_code`',
    default: undefined,
  }),
  name: t.String(),
  total: t.Number(),
})

export const WebFontsSchema = t.Unknown()
