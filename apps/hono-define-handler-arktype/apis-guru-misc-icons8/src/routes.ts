import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthArgumentSchema = type({ hash: type('string').describe('Authorization hash') })

export type AuthArgument = typeof AuthArgumentSchema.infer

export const CategoryV3ItemSchema = type({
  'category_code?': 'string',
  'category_name?': 'string',
  'subcategory?': 'unknown[]',
})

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
})

export type CollectionWebFontTaskArguments = typeof CollectionWebFontTaskArgumentsSchema.infer

export const CompactCategoryV3ItemSchema = type({ api_code: 'string', name: 'string' })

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
})

export type CompactIconV3Item = typeof CompactIconV3ItemSchema.infer

export const IconV3ItemSchema = type(CompactIconV3ItemSchema).and(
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

export type IconV3Item = typeof IconV3ItemSchema.infer

export const MetaSchema = type('unknown')

export type Meta = typeof MetaSchema.infer

export const SearchSchema = type('unknown')

export type Search = typeof SearchSchema.infer

export const TaskErrorSchema = type({
  code: type(
    "'json_not_valid' | 'auth_required' | 'auth_failed' | 'access_denied' | 'io_fail' | 'database_fail' | 'argument_is_missed' | 'argument_is_wrong' | 'paid_feature' | 'not_possible'",
  ).describe('error code'),
  description: type('string').describe('human readable error message'),
})

export type TaskError = typeof TaskErrorSchema.infer

export const TaskResultSchema = type({
  'description?': type('string').describe('human readable description'),
  id: type('string').describe('task identifier'),
  'results?': type({ 'zip?': type('string').describe('URL to webfont files in ZIP format') }),
  status: type(
    "'`preparing+' | 'idle' | 'in_progress' | 'timeout' | 'complete' | 'failed'",
  ).describe('task status'),
  type: type("'create_web_font' | 'create_svg_set'").describe('task type'),
})

export type TaskResult = typeof TaskResultSchema.infer

export const TotalV3ItemSchema = type({
  api_code: type(
    "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
  ).describe('icons style code; in other places it named `plarform` or `platform_api_code`'),
  name: 'string',
  total: 'number',
})

export type TotalV3Item = typeof TotalV3ItemSchema.infer

export const WebFontsSchema = type('unknown')

export type WebFonts = typeof WebFontsSchema.infer

export const FromACollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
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
    },
  },
}

export const getApiIconsetsV3CategoriesPlatformPlatformLanguageLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      platform: "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
      language: "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'parameters?': type({ 'language?': 'string', 'platform?': 'string' }).describe(
        'copy of the input parameters from the request',
      ),
      'result?': type({ 'categories?': 'unknown[]' }).describe('the result of operation'),
    })['~standard'],
  },
})

export const getApiIconsetsV3CategoryCategoryCategorySubcategorySubcategoryAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({
        category: 'string',
        subcategory: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        platform: "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
        language: "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
      })['~standard'],
    },
    response: {
      '~standard': type({
        'parameters?': type({
          'amount?': 'number',
          'category?': 'string',
          'language?': 'string',
          'offset?': 'string',
          'platform?': 'string',
          'subcategory?': 'string',
        }).describe('copy of the input parameters from the request'),
        'result?': type({ 'category?': 'unknown[]' }).describe('the result of operation'),
      })['~standard'],
    },
  })

export const getApiIconsetsV3LatestTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        platform: "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
        language: "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
      })['~standard'],
    },
    response: {
      '~standard': type({
        'parameters?': type({
          'amount?': 'number',
          'language?': 'string',
          'offset?': 'string',
          'platform?': 'string',
          'term?': 'string',
        }).describe('copy of the input parameters from the request'),
        'result?': type({ 'latest?': 'unknown[]' }).describe('the result of operation'),
      })['~standard'],
    },
  })

export const getApiIconsetsV3SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler =
  defineHandler({
    param: {
      '~standard': type({
        term: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        exact_amount: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        platform: "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
        language: "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
      })['~standard'],
    },
    response: {
      '~standard': type({
        'parameters?': type({
          'amount?': 'number',
          'language?': 'string',
          'offset?': 'string',
          'platform?': 'string',
          'term?': 'string',
        }).describe('copy of the input parameters from the request'),
        'result?': type({ 'search?': 'unknown[]' }).describe('the result of operation'),
      })['~standard'],
    },
  })

export const getApiIconsetsV3TotalSinceSinceHandler = defineHandler({
  param: { '~standard': type({ since: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'parameters?': type({ 'since?': 'string' }).describe(
        'copy of the input parameters from the request',
      ),
      'result?': type({ 'total?': 'unknown[]' }).describe('the result of operation'),
    })['~standard'],
  },
})

export const getApiIconsetsV4SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler =
  defineHandler({
    param: {
      '~standard': type({
        term: 'string',
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        platform: type.enumerated(
          'all',
          'ios7',
          'ios11',
          'win8',
          'win10',
          'android',
          'androidL',
          'color',
          'office',
          'ultraviolet',
          'nolan',
          'p1em',
          'dotty',
          'dusk',
          'Dusk_Wired',
          'cotton',
          'doodle',
          'flat_round',
        ),
        language:
          "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES' | 'zh-CN' | 'ja-JP'",
      })['~standard'],
    },
    response: {
      '~standard': type({
        'icons?': type('unknown[]').describe('the result of operation'),
        'parameters?': type({
          'amount `50`?': 'string',
          'language?': 'string',
          'offset?': 'string',
          'platform?': 'string',
          'term?': 'string',
        }).describe('copy of the input parameters from the request'),
      })['~standard'],
    },
  })

export const postApiTaskWebFontCollectionHandler = defineHandler({
  json: {
    '~standard': type({
      'auth?': type({ hash: type('string').describe('Authorization hash') }),
      'task?': type({
        'arguments?': type({
          collection: type('string').describe('collection identifier'),
          'css_prefix?': type('string').describe(
            'prefix for CSS rules, used to generate LESS/SCSS',
          ),
          'css_rules_case?': type("'lowercase' | 'as_is'").describe('glyph names conversion rule'),
          'css_selector?': type('string').describe(
            'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
          ),
          font_name: type('string').describe('name of iconic webfont'),
        }),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'messages?': 'unknown[]',
      'result?': type({
        'description?': type('string').describe('human readable description'),
        id: type('string').describe('task identifier'),
        'results?': type({ 'zip?': 'string' }),
        status: type('string').describe('task status'),
        type: type('string').describe('task type'),
      }),
    })['~standard'],
  },
})

export const postApiTaskWebFontIconsHandler = defineHandler({
  json: {
    '~standard': type({
      'auth?': type({ hash: type('string').describe('Authorization hash') }),
      'task?': type({
        'arguments?': type({
          collection: type('string').describe('collection identifier'),
          'css_prefix?': type('string').describe(
            'prefix for CSS rules, used to generate LESS/SCSS',
          ),
          'css_rules_case?': type("'lowercase' | 'as_is'").describe('glyph names conversion rule'),
          'css_selector?': type('string').describe(
            'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
          ),
          font_name: type('string').describe('name of iconic webfont'),
        }),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'messages?': 'unknown[]',
      'result?': type({
        'description?': type('string').describe('human readable description'),
        id: type('string').describe('task identifier'),
        'results?': type({ 'zip?': 'string' }),
        status: type('string').describe('task status'),
        type: type('string').describe('task type'),
      }),
    })['~standard'],
  },
})
