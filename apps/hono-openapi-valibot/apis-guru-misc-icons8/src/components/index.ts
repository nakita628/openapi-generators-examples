import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AuthArgumentSchema = v.pipe(
  v.object({ hash: v.pipe(v.string(), v.description('Authorization hash')) }),
  v.metadata({ ref: 'AuthArgument' }),
)

export type AuthArgument = v.InferOutput<typeof AuthArgumentSchema>

export const CategoryV3ItemSchema = v.pipe(
  v.partial(
    v.object({
      category_code: v.string(),
      category_name: v.string(),
      subcategory: v.array(v.any()),
    }),
  ),
  v.metadata({ ref: 'CategoryV3Item' }),
)

export type CategoryV3Item = v.InferOutput<typeof CategoryV3ItemSchema>

export const CollectionWebFontTaskArgumentsSchema = v.pipe(
  v.partial(
    v.object({
      arguments: v.object({
        collection: v.pipe(v.string(), v.description('collection identifier')),
        css_prefix: v.optional(
          v.pipe(v.string(), v.description('prefix for CSS rules, used to generate LESS/SCSS')),
        ),
        css_rules_case: v.optional(
          v.pipe(v.picklist(['lowercase', 'as_is']), v.description('glyph names conversion rule')),
        ),
        css_selector: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
            ),
          ),
        ),
        font_name: v.pipe(v.string(), v.description('name of iconic webfont')),
      }),
    }),
  ),
  v.metadata({ ref: 'CollectionWebFontTaskArguments' }),
)

export type CollectionWebFontTaskArguments = v.InferOutput<
  typeof CollectionWebFontTaskArgumentsSchema
>

export const CompactCategoryV3ItemSchema = v.pipe(
  v.object({ api_code: v.string(), name: v.string() }),
  v.metadata({ ref: 'CompactCategoryV3Item' }),
)

export type CompactCategoryV3Item = v.InferOutput<typeof CompactCategoryV3ItemSchema>

export const CompactIconV3ItemSchema = v.pipe(
  v.object({
    category: v.optional(v.string()),
    common_icon_id: v.pipe(
      v.number(),
      v.description(
        'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
      ),
    ),
    created: v.pipe(v.string(), v.description('date (ISO8601 format) of icon was published')),
    features: v.pipe(
      v.object({
        bitmap: v.pipe(
          v.number(),
          v.description('"Could user use images in bitmap / raster formats in any size ?"'),
        ),
        nolink: v.pipe(
          v.number(),
          v.description('"Could user use images without any link to Icons8 ?"'),
        ),
        vector: v.pipe(v.number(), v.description('"Could user use images in vector formats ?"')),
      }),
      v.description(
        'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
      ),
    ),
    id: v.pipe(v.number(), v.description('unique icon identifier')),
    name: v.pipe(v.string(), v.description('icon name')),
    platform_code: v.pipe(v.string(), v.description('icon style')),
    share: v.optional(
      v.pipe(
        v.partial(
          v.object({
            png: v.pipe(v.array(v.any()), v.description('some raster images for share the icon')),
            url: v.pipe(v.string(), v.description('short URL to use in twitter')),
          }),
        ),
        v.description('internal service attribute; some links to spread the world'),
      ),
    ),
    subcategory: v.optional(v.object({ api_code: v.string(), name: v.string() })),
    svg: v.pipe(v.string(), v.description('plain SVG content of icon')),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
        ),
      ),
    ),
    vector: v.optional(
      v.pipe(
        v.partial(
          v.object({
            eps: v.pipe(v.string(), v.description('absolute URL to file in EPS format')),
            pdf: v.pipe(v.string(), v.description('absolute URL to file in PDF format')),
            'svg-editable': v.pipe(v.string(), v.description('absolute URL to original SVG file')),
            'svg-simplified': v.pipe(
              v.string(),
              v.description('absolute URL to compressed and simplified SVG file'),
            ),
          }),
        ),
        v.description(
          "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CompactIconV3Item' }),
)

export type CompactIconV3Item = v.InferOutput<typeof CompactIconV3ItemSchema>

export const IconV3ItemSchema = v.pipe(
  v.intersect([
    CompactIconV3ItemSchema,
    v.object({
      category: v.optional(v.string()),
      common_icon_id: v.pipe(
        v.number(),
        v.description(
          'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
        ),
      ),
      created: v.pipe(v.string(), v.description('date (ISO8601 format) of icon was published')),
      features: v.pipe(
        v.object({
          bitmap: v.pipe(
            v.number(),
            v.description('"Could user use images in bitmap / raster formats in any size ?"'),
          ),
          nolink: v.pipe(
            v.number(),
            v.description('"Could user use images without any link to Icons8 ?"'),
          ),
          vector: v.pipe(v.number(), v.description('"Could user use images in vector formats ?"')),
        }),
        v.description(
          'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
        ),
      ),
      id: v.pipe(v.number(), v.description('unique icon identifier')),
      name: v.pipe(v.string(), v.description('icon name')),
      platform_code: v.pipe(v.string(), v.description('icon style')),
      share: v.optional(
        v.pipe(
          v.partial(
            v.object({
              png: v.pipe(v.array(v.any()), v.description('some raster images for share the icon')),
              url: v.pipe(v.string(), v.description('short URL to use in twitter')),
            }),
          ),
          v.description('internal service attribute; some links to spread the world'),
        ),
      ),
      subcategory: v.optional(v.object({ api_code: v.string(), name: v.string() })),
      svg: v.pipe(v.string(), v.description('plain SVG content of icon')),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
          ),
        ),
      ),
      vector: v.optional(
        v.pipe(
          v.partial(
            v.object({
              eps: v.pipe(v.string(), v.description('absolute URL to file in EPS format')),
              pdf: v.pipe(v.string(), v.description('absolute URL to file in PDF format')),
              'svg-editable': v.pipe(
                v.string(),
                v.description('absolute URL to original SVG file'),
              ),
              'svg-simplified': v.pipe(
                v.string(),
                v.description('absolute URL to compressed and simplified SVG file'),
              ),
            }),
          ),
          v.description(
            "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
          ),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'IconV3Item' }),
)

export type IconV3Item = v.InferOutput<typeof IconV3ItemSchema>

export const MetaSchema = v.pipe(v.any(), v.metadata({ ref: 'Meta' }))

export type Meta = v.InferOutput<typeof MetaSchema>

export const SearchSchema = v.pipe(v.any(), v.metadata({ ref: 'Search' }))

export type Search = v.InferOutput<typeof SearchSchema>

export const TaskErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.picklist([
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
      ]),
      v.description('error code'),
    ),
    description: v.pipe(v.string(), v.description('human readable error message')),
  }),
  v.metadata({ ref: 'TaskError' }),
)

export type TaskError = v.InferOutput<typeof TaskErrorSchema>

export const TaskResultSchema = v.pipe(
  v.object({
    description: v.optional(v.pipe(v.string(), v.description('human readable description'))),
    id: v.pipe(v.string(), v.description('task identifier')),
    results: v.optional(
      v.partial(
        v.object({ zip: v.pipe(v.string(), v.description('URL to webfont files in ZIP format')) }),
      ),
    ),
    status: v.pipe(
      v.picklist(['`preparing+', 'idle', 'in_progress', 'timeout', 'complete', 'failed']),
      v.description('task status'),
    ),
    type: v.pipe(v.picklist(['create_web_font', 'create_svg_set']), v.description('task type')),
  }),
  v.metadata({ ref: 'TaskResult' }),
)

export type TaskResult = v.InferOutput<typeof TaskResultSchema>

export const TotalV3ItemSchema = v.pipe(
  v.object({
    api_code: v.pipe(
      v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
      v.description('icons style code; in other places it named `plarform` or `platform_api_code`'),
    ),
    name: v.string(),
    total: v.number(),
  }),
  v.metadata({ ref: 'TotalV3Item' }),
)

export type TotalV3Item = v.InferOutput<typeof TotalV3ItemSchema>

export const WebFontsSchema = v.pipe(v.any(), v.metadata({ ref: 'Web_Fonts' }))

export type WebFonts = v.InferOutput<typeof WebFontsSchema>

export const FromACollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(
            v.object({
              auth: v.object({ hash: v.pipe(v.string(), v.description('Authorization hash')) }),
              task: v.partial(
                v.object({
                  arguments: v.object({
                    collection: v.pipe(v.string(), v.description('collection identifier')),
                    css_prefix: v.pipe(
                      v.optional(v.string(), 'icons8'),
                      v.description('prefix for CSS rules, used to generate LESS/SCSS'),
                    ),
                    css_rules_case: v.pipe(
                      v.optional(v.picklist(['lowercase', 'as_is']), 'lowercase'),
                      v.description('glyph names conversion rule'),
                    ),
                    css_selector: v.pipe(
                      v.optional(v.string(), '.icons8-{{glyph}}'),
                      v.description(
                        'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                      ),
                    ),
                    font_name: v.pipe(
                      v.optional(v.string(), 'font_icons8'),
                      v.description('name of iconic webfont'),
                    ),
                  }),
                }),
              ),
            }),
          ),
          v.metadata({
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
        ),
      ),
    },
  },
}
