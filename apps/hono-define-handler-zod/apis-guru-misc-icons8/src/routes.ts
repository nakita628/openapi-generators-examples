import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuthArgumentSchema = z.object({
  hash: z.string().meta({ description: 'Authorization hash' }),
})

export type AuthArgument = z.infer<typeof AuthArgumentSchema>

export const CategoryV3ItemSchema = z.object({
  category_code: z.string().exactOptional(),
  category_name: z.string().exactOptional(),
  subcategory: z.array(z.any()).exactOptional(),
})

export type CategoryV3Item = z.infer<typeof CategoryV3ItemSchema>

export const CollectionWebFontTaskArgumentsSchema = z.object({
  arguments: z
    .object({
      collection: z.string().meta({ description: 'collection identifier' }),
      css_prefix: z
        .string()
        .meta({ description: 'prefix for CSS rules, used to generate LESS/SCSS' })
        .exactOptional(),
      css_rules_case: z
        .enum(['lowercase', 'as_is'])
        .meta({ description: 'glyph names conversion rule' })
        .exactOptional(),
      css_selector: z
        .string()
        .meta({
          description:
            'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
        })
        .exactOptional(),
      font_name: z.string().meta({ description: 'name of iconic webfont' }),
    })
    .exactOptional(),
})

export type CollectionWebFontTaskArguments = z.infer<typeof CollectionWebFontTaskArgumentsSchema>

export const CompactCategoryV3ItemSchema = z.object({ api_code: z.string(), name: z.string() })

export type CompactCategoryV3Item = z.infer<typeof CompactCategoryV3ItemSchema>

export const CompactIconV3ItemSchema = z.object({
  category: z.string().exactOptional(),
  common_icon_id: z
    .number()
    .meta({
      description:
        'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
    }),
  created: z.string().meta({ description: 'date (ISO8601 format) of icon was published' }),
  features: z
    .object({
      bitmap: z
        .number()
        .meta({ description: '"Could user use images in bitmap / raster formats in any size ?"' }),
      nolink: z
        .number()
        .meta({ description: '"Could user use images without any link to Icons8 ?"' }),
      vector: z.number().meta({ description: '"Could user use images in vector formats ?"' }),
    })
    .meta({
      description:
        'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
    }),
  id: z.number().meta({ description: 'unique icon identifier' }),
  name: z.string().meta({ description: 'icon name' }),
  platform_code: z.string().meta({ description: 'icon style' }),
  share: z
    .object({
      png: z
        .array(z.any())
        .meta({ description: 'some raster images for share the icon' })
        .exactOptional(),
      url: z.string().meta({ description: 'short URL to use in twitter' }).exactOptional(),
    })
    .meta({ description: 'internal service attribute; some links to spread the world' })
    .exactOptional(),
  subcategory: z.object({ api_code: z.string(), name: z.string() }).exactOptional(),
  svg: z.string().meta({ description: 'plain SVG content of icon' }),
  url: z
    .string()
    .meta({
      description:
        'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
    })
    .exactOptional(),
  vector: z
    .object({
      eps: z.string().meta({ description: 'absolute URL to file in EPS format' }).exactOptional(),
      pdf: z.string().meta({ description: 'absolute URL to file in PDF format' }).exactOptional(),
      'svg-editable': z
        .string()
        .meta({ description: 'absolute URL to original SVG file' })
        .exactOptional(),
      'svg-simplified': z
        .string()
        .meta({ description: 'absolute URL to compressed and simplified SVG file' })
        .exactOptional(),
    })
    .meta({
      description:
        "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
    })
    .exactOptional(),
})

export type CompactIconV3Item = z.infer<typeof CompactIconV3ItemSchema>

export const IconV3ItemSchema = z.intersection(
  CompactIconV3ItemSchema,
  z.object({
    category: z.string().exactOptional(),
    common_icon_id: z
      .number()
      .meta({
        description:
          'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
      }),
    created: z.string().meta({ description: 'date (ISO8601 format) of icon was published' }),
    features: z
      .object({
        bitmap: z
          .number()
          .meta({
            description: '"Could user use images in bitmap / raster formats in any size ?"',
          }),
        nolink: z
          .number()
          .meta({ description: '"Could user use images without any link to Icons8 ?"' }),
        vector: z.number().meta({ description: '"Could user use images in vector formats ?"' }),
      })
      .meta({
        description:
          'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
      }),
    id: z.number().meta({ description: 'unique icon identifier' }),
    name: z.string().meta({ description: 'icon name' }),
    platform_code: z.string().meta({ description: 'icon style' }),
    share: z
      .object({
        png: z
          .array(z.any())
          .meta({ description: 'some raster images for share the icon' })
          .exactOptional(),
        url: z.string().meta({ description: 'short URL to use in twitter' }).exactOptional(),
      })
      .meta({ description: 'internal service attribute; some links to spread the world' })
      .exactOptional(),
    subcategory: z.object({ api_code: z.string(), name: z.string() }).exactOptional(),
    svg: z.string().meta({ description: 'plain SVG content of icon' }),
    url: z
      .string()
      .meta({
        description:
          'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
      })
      .exactOptional(),
    vector: z
      .object({
        eps: z.string().meta({ description: 'absolute URL to file in EPS format' }).exactOptional(),
        pdf: z.string().meta({ description: 'absolute URL to file in PDF format' }).exactOptional(),
        'svg-editable': z
          .string()
          .meta({ description: 'absolute URL to original SVG file' })
          .exactOptional(),
        'svg-simplified': z
          .string()
          .meta({ description: 'absolute URL to compressed and simplified SVG file' })
          .exactOptional(),
      })
      .meta({
        description:
          "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
      })
      .exactOptional(),
  }),
)

export type IconV3Item = z.infer<typeof IconV3ItemSchema>

export const MetaSchema = z.any()

export type Meta = z.infer<typeof MetaSchema>

export const SearchSchema = z.any()

export type Search = z.infer<typeof SearchSchema>

export const TaskErrorSchema = z.object({
  code: z
    .enum([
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
    ])
    .meta({ description: 'error code' }),
  description: z.string().meta({ description: 'human readable error message' }),
})

export type TaskError = z.infer<typeof TaskErrorSchema>

export const TaskResultSchema = z.object({
  description: z.string().meta({ description: 'human readable description' }).exactOptional(),
  id: z.string().meta({ description: 'task identifier' }),
  results: z
    .object({
      zip: z.string().meta({ description: 'URL to webfont files in ZIP format' }).exactOptional(),
    })
    .exactOptional(),
  status: z
    .enum(['`preparing+', 'idle', 'in_progress', 'timeout', 'complete', 'failed'])
    .meta({ description: 'task status' }),
  type: z.enum(['create_web_font', 'create_svg_set']).meta({ description: 'task type' }),
})

export type TaskResult = z.infer<typeof TaskResultSchema>

export const TotalV3ItemSchema = z.object({
  api_code: z
    .enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office'])
    .meta({
      description: 'icons style code; in other places it named `plarform` or `platform_api_code`',
    }),
  name: z.string(),
  total: z.number(),
})

export type TotalV3Item = z.infer<typeof TotalV3ItemSchema>

export const WebFontsSchema = z.any()

export type WebFonts = z.infer<typeof WebFontsSchema>

export const FromACollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
        .object({
          auth: z
            .object({ hash: z.string().meta({ description: 'Authorization hash' }) })
            .exactOptional(),
          task: z
            .object({
              arguments: z
                .object({
                  collection: z.string().meta({ description: 'collection identifier' }),
                  css_prefix: z
                    .string()
                    .default('icons8')
                    .meta({ description: 'prefix for CSS rules, used to generate LESS/SCSS' })
                    .exactOptional(),
                  css_rules_case: z
                    .enum(['lowercase', 'as_is'])
                    .default('lowercase')
                    .meta({ description: 'glyph names conversion rule' })
                    .exactOptional(),
                  css_selector: z
                    .string()
                    .default('.icons8-{{glyph}}')
                    .meta({
                      description:
                        'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                    })
                    .exactOptional(),
                  font_name: z
                    .string()
                    .default('font_icons8')
                    .meta({ description: 'name of iconic webfont' }),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              auth: { hash: 'api-demo-user' },
              task: {
                arguments: {
                  collection: 'bef787ce-41ad-4424-8e0e-19ce78e104c3',
                  css_prefix: 'icons8',
                  css_rules_case: 'lowercase',
                  css_selector: '.icons8-{{glyph}}',
                  font_name: 'Material Very Basic',
                },
              },
            },
          ],
        }),
    },
  },
}

export const getApiIconsetsV3CategoriesPlatformPlatformLanguageLanguageHandler = defineHandler({
  param: z.object({
    platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
    language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
  }),
  response: z.object({
    parameters: z
      .object({ language: z.string().exactOptional(), platform: z.string().exactOptional() })
      .meta({ description: 'copy of the input parameters from the request' })
      .exactOptional(),
    result: z
      .object({ categories: z.array(z.any()).exactOptional() })
      .meta({ description: 'the result of operation' })
      .exactOptional(),
  }),
})

export const getApiIconsetsV3CategoryCategoryCategorySubcategorySubcategoryAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler =
  defineHandler({
    param: z.object({
      category: z.string(),
      subcategory: z.string(),
      amount: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(25),
      offset: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
      language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
    }),
    response: z.object({
      parameters: z
        .object({
          amount: z.number().exactOptional(),
          category: z.string().exactOptional(),
          language: z.string().exactOptional(),
          offset: z.string().exactOptional(),
          platform: z.string().exactOptional(),
          subcategory: z.string().exactOptional(),
        })
        .meta({ description: 'copy of the input parameters from the request' })
        .exactOptional(),
      result: z
        .object({ category: z.array(z.any()).exactOptional() })
        .meta({ description: 'the result of operation' })
        .exactOptional(),
    }),
  })

export const getApiIconsetsV3LatestTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler =
  defineHandler({
    param: z.object({
      amount: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(25),
      offset: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
      language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
    }),
    response: z.object({
      parameters: z
        .object({
          amount: z.number().exactOptional(),
          language: z.string().exactOptional(),
          offset: z.string().exactOptional(),
          platform: z.string().exactOptional(),
          term: z.string().exactOptional(),
        })
        .meta({ description: 'copy of the input parameters from the request' })
        .exactOptional(),
      result: z
        .object({ latest: z.array(z.any()).exactOptional() })
        .meta({ description: 'the result of operation' })
        .exactOptional(),
    }),
  })

export const getApiIconsetsV3SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler =
  defineHandler({
    param: z.object({
      term: z.string(),
      amount: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(25),
      exact_amount: z.stringbool(),
      offset: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
      language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
    }),
    response: z.object({
      parameters: z
        .object({
          amount: z.number().exactOptional(),
          language: z.string().exactOptional(),
          offset: z.string().exactOptional(),
          platform: z.string().exactOptional(),
          term: z.string().exactOptional(),
        })
        .meta({ description: 'copy of the input parameters from the request' })
        .exactOptional(),
      result: z
        .object({ search: z.array(z.any()).exactOptional() })
        .meta({ description: 'the result of operation' })
        .exactOptional(),
    }),
  })

export const getApiIconsetsV3TotalSinceSinceHandler = defineHandler({
  param: z.object({ since: z.string() }),
  response: z.object({
    parameters: z
      .object({ since: z.string().exactOptional() })
      .meta({ description: 'copy of the input parameters from the request' })
      .exactOptional(),
    result: z
      .object({ total: z.array(z.any()).exactOptional() })
      .meta({ description: 'the result of operation' })
      .exactOptional(),
  }),
})

export const getApiIconsetsV4SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler =
  defineHandler({
    param: z.object({
      term: z.string(),
      amount: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(50),
      offset: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      platform: z
        .enum([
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
        ])
        .default('all'),
      language: z
        .enum([
          'en-US',
          'fr-FR',
          'de-DE',
          'it-IT',
          'pt-BR',
          'pl-PL',
          'ru-RU',
          'es-ES',
          'zh-CN',
          'ja-JP',
        ])
        .default('en-US'),
    }),
    response: z.object({
      icons: z.array(z.any()).meta({ description: 'the result of operation' }).exactOptional(),
      parameters: z
        .object({
          'amount `50`': z.string().exactOptional(),
          language: z.string().exactOptional(),
          offset: z.string().exactOptional(),
          platform: z.string().exactOptional(),
          term: z.string().exactOptional(),
        })
        .meta({ description: 'copy of the input parameters from the request' })
        .exactOptional(),
    }),
  })

export const postApiTaskWebFontCollectionHandler = defineHandler({
  json: z
    .object({
      auth: z
        .object({ hash: z.string().meta({ description: 'Authorization hash' }) })
        .exactOptional(),
      task: z
        .object({
          arguments: z
            .object({
              collection: z.string().meta({ description: 'collection identifier' }),
              css_prefix: z
                .string()
                .default('icons8')
                .meta({ description: 'prefix for CSS rules, used to generate LESS/SCSS' })
                .exactOptional(),
              css_rules_case: z
                .enum(['lowercase', 'as_is'])
                .default('lowercase')
                .meta({ description: 'glyph names conversion rule' })
                .exactOptional(),
              css_selector: z
                .string()
                .default('.icons8-{{glyph}}')
                .meta({
                  description:
                    'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                })
                .exactOptional(),
              font_name: z
                .string()
                .default('font_icons8')
                .meta({ description: 'name of iconic webfont' }),
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          auth: { hash: 'api-demo-user' },
          task: {
            arguments: {
              collection: 'bef787ce-41ad-4424-8e0e-19ce78e104c3',
              css_prefix: 'icons8',
              css_rules_case: 'lowercase',
              css_selector: '.icons8-{{glyph}}',
              font_name: 'Material Very Basic',
            },
          },
        },
      ],
    }),
  response: z.object({
    messages: z.array(z.any()).exactOptional(),
    result: z
      .object({
        description: z.string().meta({ description: 'human readable description' }).exactOptional(),
        id: z.string().meta({ description: 'task identifier' }),
        results: z.object({ zip: z.string().exactOptional() }).exactOptional(),
        status: z.string().meta({ description: 'task status' }),
        type: z.string().meta({ description: 'task type' }),
      })
      .exactOptional(),
  }),
})

export const postApiTaskWebFontIconsHandler = defineHandler({
  json: z
    .object({
      auth: z
        .object({ hash: z.string().meta({ description: 'Authorization hash' }) })
        .exactOptional(),
      task: z
        .object({
          arguments: z
            .object({
              collection: z.string().meta({ description: 'collection identifier' }),
              css_prefix: z
                .string()
                .default('icons8')
                .meta({ description: 'prefix for CSS rules, used to generate LESS/SCSS' })
                .exactOptional(),
              css_rules_case: z
                .enum(['lowercase', 'as_is'])
                .default('lowercase')
                .meta({ description: 'glyph names conversion rule' })
                .exactOptional(),
              css_selector: z
                .string()
                .default('.icons8-{{glyph}}')
                .meta({
                  description:
                    'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                })
                .exactOptional(),
              font_name: z
                .string()
                .default('font_icons8')
                .meta({ description: 'name of iconic webfont' }),
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          auth: { hash: 'api-demo-user' },
          task: {
            arguments: {
              collection: 'bef787ce-41ad-4424-8e0e-19ce78e104c3',
              css_prefix: 'icons8',
              css_rules_case: 'lowercase',
              css_selector: '.icons8-{{glyph}}',
              font_name: 'Material Very Basic',
            },
          },
        },
      ],
    }),
  response: z.object({
    messages: z.array(z.any()).exactOptional(),
    result: z
      .object({
        description: z.string().meta({ description: 'human readable description' }).exactOptional(),
        id: z.string().meta({ description: 'task identifier' }),
        results: z.object({ zip: z.string().exactOptional() }).exactOptional(),
        status: z.string().meta({ description: 'task status' }),
        type: z.string().meta({ description: 'task type' }),
      })
      .exactOptional(),
  }),
})
