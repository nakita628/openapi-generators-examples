import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AuthArgumentSchema = type({
  hash: type('string').describe('Authorization hash'),
}).configure({ ref: 'AuthArgument' })

export type AuthArgument = typeof AuthArgumentSchema.infer

export const CategoryV3ItemSchema = type({
  'category_code?': 'string',
  'category_name?': 'string',
  'subcategory?': 'unknown[]',
}).configure({ ref: 'CategoryV3Item' })

export type CategoryV3Item = typeof CategoryV3ItemSchema.infer

export const CollectionWebFontTaskArgumentsSchema = type({
  'arguments?': type({
    collection: type('string').describe('collection identifier'),
    'css_prefix?': type('string').describe('prefix for CSS rules, used to generate LESS/SCSS'),
    'css_rules_case?': type("'lowercase' | 'as_is'").describe('glyph names conversion rule'),
    'css_selector?': type('string').describe(
      'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
    ),
    font_name: type('string').describe('name of iconic webfont'),
  }),
}).configure({ ref: 'CollectionWebFontTaskArguments' })

export type CollectionWebFontTaskArguments = typeof CollectionWebFontTaskArgumentsSchema.infer

export const CompactCategoryV3ItemSchema = type({ api_code: 'string', name: 'string' }).configure({
  ref: 'CompactCategoryV3Item',
})

export type CompactCategoryV3Item = typeof CompactCategoryV3ItemSchema.infer

export const CompactIconV3ItemSchema = type({
  'category?': 'string',
  common_icon_id: type('number').describe(
    'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
  ),
  created: type('string').describe('date (ISO8601 format) of icon was published'),
  features: type({
    bitmap: type('number').describe(
      '"Could user use images in bitmap / raster formats in any size ?"',
    ),
    nolink: type('number').describe('"Could user use images without any link to Icons8 ?"'),
    vector: type('number').describe('"Could user use images in vector formats ?"'),
  }).describe(
    'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
  ),
  id: type('number').describe('unique icon identifier'),
  name: type('string').describe('icon name'),
  platform_code: type('string').describe('icon style'),
  'share?': type({
    'png?': type('unknown[]').describe('some raster images for share the icon'),
    'url?': type('string').describe('short URL to use in twitter'),
  }).describe('internal service attribute; some links to spread the world'),
  'subcategory?': type({ api_code: 'string', name: 'string' }),
  svg: type('string').describe('plain SVG content of icon'),
  'url?': type('string').describe(
    'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
  ),
  'vector?': type({
    'eps?': type('string').describe('absolute URL to file in EPS format'),
    'pdf?': type('string').describe('absolute URL to file in PDF format'),
    'svg-editable?': type('string').describe('absolute URL to original SVG file'),
    'svg-simplified?': type('string').describe(
      'absolute URL to compressed and simplified SVG file',
    ),
  }).describe(
    "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
  ),
}).configure({ ref: 'CompactIconV3Item' })

export type CompactIconV3Item = typeof CompactIconV3ItemSchema.infer

export const IconV3ItemSchema = type(CompactIconV3ItemSchema)
  .and(
    type({
      'category?': 'string',
      common_icon_id: type('number').describe(
        'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
      ),
      created: type('string').describe('date (ISO8601 format) of icon was published'),
      features: type({
        bitmap: type('number').describe(
          '"Could user use images in bitmap / raster formats in any size ?"',
        ),
        nolink: type('number').describe('"Could user use images without any link to Icons8 ?"'),
        vector: type('number').describe('"Could user use images in vector formats ?"'),
      }).describe(
        'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
      ),
      id: type('number').describe('unique icon identifier'),
      name: type('string').describe('icon name'),
      platform_code: type('string').describe('icon style'),
      'share?': type({
        'png?': type('unknown[]').describe('some raster images for share the icon'),
        'url?': type('string').describe('short URL to use in twitter'),
      }).describe('internal service attribute; some links to spread the world'),
      'subcategory?': type({ api_code: 'string', name: 'string' }),
      svg: type('string').describe('plain SVG content of icon'),
      'url?': type('string').describe(
        'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
      ),
      'vector?': type({
        'eps?': type('string').describe('absolute URL to file in EPS format'),
        'pdf?': type('string').describe('absolute URL to file in PDF format'),
        'svg-editable?': type('string').describe('absolute URL to original SVG file'),
        'svg-simplified?': type('string').describe(
          'absolute URL to compressed and simplified SVG file',
        ),
      }).describe(
        "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
      ),
    }),
  )
  .configure({ ref: 'IconV3Item' })

export type IconV3Item = typeof IconV3ItemSchema.infer

export const MetaSchema = type('unknown').configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const SearchSchema = type('unknown').configure({ ref: 'Search' })

export type Search = typeof SearchSchema.infer

export const TaskErrorSchema = type({
  code: type(
    "'json_not_valid' | 'auth_required' | 'auth_failed' | 'access_denied' | 'io_fail' | 'database_fail' | 'argument_is_missed' | 'argument_is_wrong' | 'paid_feature' | 'not_possible'",
  ).describe('error code'),
  description: type('string').describe('human readable error message'),
}).configure({ ref: 'TaskError' })

export type TaskError = typeof TaskErrorSchema.infer

export const TaskResultSchema = type({
  'description?': type('string').describe('human readable description'),
  id: type('string').describe('task identifier'),
  'results?': type({ 'zip?': type('string').describe('URL to webfont files in ZIP format') }),
  status: type(
    "'`preparing+' | 'idle' | 'in_progress' | 'timeout' | 'complete' | 'failed'",
  ).describe('task status'),
  type: type("'create_web_font' | 'create_svg_set'").describe('task type'),
}).configure({ ref: 'TaskResult' })

export type TaskResult = typeof TaskResultSchema.infer

export const TotalV3ItemSchema = type({
  api_code: type(
    "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
  ).describe('icons style code; in other places it named `plarform` or `platform_api_code`'),
  name: 'string',
  total: 'number',
}).configure({ ref: 'TotalV3Item' })

export type TotalV3Item = typeof TotalV3ItemSchema.infer

export const WebFontsSchema = type('unknown').configure({ ref: 'Web_Fonts' })

export type WebFonts = typeof WebFontsSchema.infer

export const FromACollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'auth?': type({ hash: type('string').describe('Authorization hash') }),
          'task?': type({
            'arguments?': type({
              collection: type('string').describe('collection identifier'),
              'css_prefix?': type('string').describe(
                'prefix for CSS rules, used to generate LESS/SCSS',
              ),
              'css_rules_case?': type("'lowercase' | 'as_is'").describe(
                'glyph names conversion rule',
              ),
              'css_selector?': type('string').describe(
                'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
              ),
              font_name: type('string').describe('name of iconic webfont'),
            }),
          }),
        }),
      ),
    },
  },
}
