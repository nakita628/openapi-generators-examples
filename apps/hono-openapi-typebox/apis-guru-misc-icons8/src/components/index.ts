import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AuthArgumentSchema = Type.Object(
  { hash: Type.String({ description: 'Authorization hash' }) },
  { ref: 'AuthArgument' },
)

export type AuthArgument = Static<typeof AuthArgumentSchema>

export const CategoryV3ItemSchema = Type.Object(
  {
    category_code: Type.Optional(Type.String()),
    category_name: Type.Optional(Type.String()),
    subcategory: Type.Optional(Type.Array(Type.Any())),
  },
  { ref: 'CategoryV3Item' },
)

export type CategoryV3Item = Static<typeof CategoryV3ItemSchema>

export const CollectionWebFontTaskArgumentsSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.Object({
        collection: Type.String({ description: 'collection identifier' }),
        css_prefix: Type.Optional(
          Type.String({ description: 'prefix for CSS rules, used to generate LESS/SCSS' }),
        ),
        css_rules_case: Type.Optional(
          Type.Union([Type.Literal('lowercase'), Type.Literal('as_is')], {
            description: 'glyph names conversion rule',
          }),
        ),
        css_selector: Type.Optional(
          Type.String({
            description:
              'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
          }),
        ),
        font_name: Type.String({ description: 'name of iconic webfont' }),
      }),
    ),
  },
  { ref: 'CollectionWebFontTaskArguments' },
)

export type CollectionWebFontTaskArguments = Static<typeof CollectionWebFontTaskArgumentsSchema>

export const CompactCategoryV3ItemSchema = Type.Object(
  { api_code: Type.String(), name: Type.String() },
  { ref: 'CompactCategoryV3Item' },
)

export type CompactCategoryV3Item = Static<typeof CompactCategoryV3ItemSchema>

export const CompactIconV3ItemSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    common_icon_id: Type.Number({
      description:
        'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
    }),
    created: Type.String({ description: 'date (ISO8601 format) of icon was published' }),
    features: Type.Object(
      {
        bitmap: Type.Number({
          description: '"Could user use images in bitmap / raster formats in any size ?"',
        }),
        nolink: Type.Number({
          description: '"Could user use images without any link to Icons8 ?"',
        }),
        vector: Type.Number({ description: '"Could user use images in vector formats ?"' }),
      },
      {
        description:
          'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
      },
    ),
    id: Type.Number({ description: 'unique icon identifier' }),
    name: Type.String({ description: 'icon name' }),
    platform_code: Type.String({ description: 'icon style' }),
    share: Type.Optional(
      Type.Object(
        {
          png: Type.Optional(
            Type.Array(Type.Any(), { description: 'some raster images for share the icon' }),
          ),
          url: Type.Optional(Type.String({ description: 'short URL to use in twitter' })),
        },
        { description: 'internal service attribute; some links to spread the world' },
      ),
    ),
    subcategory: Type.Optional(Type.Object({ api_code: Type.String(), name: Type.String() })),
    svg: Type.String({ description: 'plain SVG content of icon' }),
    url: Type.Optional(
      Type.String({
        description:
          'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
      }),
    ),
    vector: Type.Optional(
      Type.Object(
        {
          eps: Type.Optional(Type.String({ description: 'absolute URL to file in EPS format' })),
          pdf: Type.Optional(Type.String({ description: 'absolute URL to file in PDF format' })),
          'svg-editable': Type.Optional(
            Type.String({ description: 'absolute URL to original SVG file' }),
          ),
          'svg-simplified': Type.Optional(
            Type.String({ description: 'absolute URL to compressed and simplified SVG file' }),
          ),
        },
        {
          description:
            "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
        },
      ),
    ),
  },
  { ref: 'CompactIconV3Item' },
)

export type CompactIconV3Item = Static<typeof CompactIconV3ItemSchema>

export const IconV3ItemSchema = Type.Intersect(
  [
    CompactIconV3ItemSchema,
    Type.Object({
      category: Type.Optional(Type.String()),
      common_icon_id: Type.Number({
        description:
          'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
      }),
      created: Type.String({ description: 'date (ISO8601 format) of icon was published' }),
      features: Type.Object(
        {
          bitmap: Type.Number({
            description: '"Could user use images in bitmap / raster formats in any size ?"',
          }),
          nolink: Type.Number({
            description: '"Could user use images without any link to Icons8 ?"',
          }),
          vector: Type.Number({ description: '"Could user use images in vector formats ?"' }),
        },
        {
          description:
            'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
        },
      ),
      id: Type.Number({ description: 'unique icon identifier' }),
      name: Type.String({ description: 'icon name' }),
      platform_code: Type.String({ description: 'icon style' }),
      share: Type.Optional(
        Type.Object(
          {
            png: Type.Optional(
              Type.Array(Type.Any(), { description: 'some raster images for share the icon' }),
            ),
            url: Type.Optional(Type.String({ description: 'short URL to use in twitter' })),
          },
          { description: 'internal service attribute; some links to spread the world' },
        ),
      ),
      subcategory: Type.Optional(Type.Object({ api_code: Type.String(), name: Type.String() })),
      svg: Type.String({ description: 'plain SVG content of icon' }),
      url: Type.Optional(
        Type.String({
          description:
            'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
        }),
      ),
      vector: Type.Optional(
        Type.Object(
          {
            eps: Type.Optional(Type.String({ description: 'absolute URL to file in EPS format' })),
            pdf: Type.Optional(Type.String({ description: 'absolute URL to file in PDF format' })),
            'svg-editable': Type.Optional(
              Type.String({ description: 'absolute URL to original SVG file' }),
            ),
            'svg-simplified': Type.Optional(
              Type.String({ description: 'absolute URL to compressed and simplified SVG file' }),
            ),
          },
          {
            description:
              "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
          },
        ),
      ),
    }),
  ],
  { ref: 'IconV3Item' },
)

export type IconV3Item = Static<typeof IconV3ItemSchema>

export const MetaSchema = Type.Any({ ref: 'Meta' })

export type Meta = Static<typeof MetaSchema>

export const SearchSchema = Type.Any({ ref: 'Search' })

export type Search = Static<typeof SearchSchema>

export const TaskErrorSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('json_not_valid'),
        Type.Literal('auth_required'),
        Type.Literal('auth_failed'),
        Type.Literal('access_denied'),
        Type.Literal('io_fail'),
        Type.Literal('database_fail'),
        Type.Literal('argument_is_missed'),
        Type.Literal('argument_is_wrong'),
        Type.Literal('paid_feature'),
        Type.Literal('not_possible'),
      ],
      { description: 'error code' },
    ),
    description: Type.String({ description: 'human readable error message' }),
  },
  { ref: 'TaskError' },
)

export type TaskError = Static<typeof TaskErrorSchema>

export const TaskResultSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'human readable description' })),
    id: Type.String({ description: 'task identifier' }),
    results: Type.Optional(
      Type.Object({
        zip: Type.Optional(Type.String({ description: 'URL to webfont files in ZIP format' })),
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('`preparing+'),
        Type.Literal('idle'),
        Type.Literal('in_progress'),
        Type.Literal('timeout'),
        Type.Literal('complete'),
        Type.Literal('failed'),
      ],
      { description: 'task status' },
    ),
    type: Type.Union([Type.Literal('create_web_font'), Type.Literal('create_svg_set')], {
      description: 'task type',
    }),
  },
  { ref: 'TaskResult' },
)

export type TaskResult = Static<typeof TaskResultSchema>

export const TotalV3ItemSchema = Type.Object(
  {
    api_code: Type.Union(
      [
        Type.Literal('ios7'),
        Type.Literal('win8'),
        Type.Literal('win10'),
        Type.Literal('android'),
        Type.Literal('androidL'),
        Type.Literal('color'),
        Type.Literal('office'),
      ],
      {
        description: 'icons style code; in other places it named `plarform` or `platform_api_code`',
      },
    ),
    name: Type.String(),
    total: Type.Number(),
  },
  { ref: 'TotalV3Item' },
)

export type TotalV3Item = Static<typeof TotalV3ItemSchema>

export const WebFontsSchema = Type.Any({ ref: 'Web_Fonts' })

export type WebFonts = Static<typeof WebFontsSchema>

export const FromACollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              auth: Type.Optional(
                Type.Object({ hash: Type.String({ description: 'Authorization hash' }) }),
              ),
              task: Type.Optional(
                Type.Object({
                  arguments: Type.Optional(
                    Type.Object({
                      collection: Type.String({ description: 'collection identifier' }),
                      css_prefix: Type.Optional(
                        Type.String({
                          description: 'prefix for CSS rules, used to generate LESS/SCSS',
                          default: 'icons8',
                        }),
                      ),
                      css_rules_case: Type.Optional(
                        Type.Union([Type.Literal('lowercase'), Type.Literal('as_is')], {
                          description: 'glyph names conversion rule',
                          default: 'lowercase',
                        }),
                      ),
                      css_selector: Type.Optional(
                        Type.String({
                          description:
                            'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                          default: '.icons8-{{glyph}}',
                        }),
                      ),
                      font_name: Type.Optional(
                        Type.String({
                          description: 'name of iconic webfont',
                          default: 'font_icons8',
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            },
            {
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
            },
          ),
        ),
      ),
    },
  },
}
