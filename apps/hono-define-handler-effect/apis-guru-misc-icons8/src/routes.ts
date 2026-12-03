import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AuthArgumentSchema = Schema.Struct({
  hash: Schema.String.annotate({ description: 'Authorization hash' }),
})

export type AuthArgument = Schema.Schema.Type<typeof AuthArgumentSchema>

export const CategoryV3ItemSchema = Schema.Struct({
  category_code: Schema.optionalKey(Schema.String),
  category_name: Schema.optionalKey(Schema.String),
  subcategory: Schema.optionalKey(Schema.Array(Schema.Unknown)),
})

export type CategoryV3Item = Schema.Schema.Type<typeof CategoryV3ItemSchema>

export const CollectionWebFontTaskArgumentsSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.Struct({
      collection: Schema.String.annotate({ description: 'collection identifier' }),
      css_prefix: Schema.optionalKey(
        Schema.String.annotate({ description: 'prefix for CSS rules, used to generate LESS/SCSS' }),
      ),
      css_rules_case: Schema.optionalKey(
        Schema.Literals(['lowercase', 'as_is']).annotate({
          description: 'glyph names conversion rule',
        }),
      ),
      css_selector: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
        }),
      ),
      font_name: Schema.String.annotate({ description: 'name of iconic webfont' }),
    }),
  ),
})

export type CollectionWebFontTaskArguments = Schema.Schema.Type<
  typeof CollectionWebFontTaskArgumentsSchema
>

export const CompactCategoryV3ItemSchema = Schema.Struct({
  api_code: Schema.String,
  name: Schema.String,
})

export type CompactCategoryV3Item = Schema.Schema.Type<typeof CompactCategoryV3ItemSchema>

export const CompactIconV3ItemSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  common_icon_id: Schema.Number.annotate({
    description:
      'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
  }),
  created: Schema.String.annotate({ description: 'date (ISO8601 format) of icon was published' }),
  features: Schema.Struct({
    bitmap: Schema.Number.annotate({
      description: '"Could user use images in bitmap / raster formats in any size ?"',
    }),
    nolink: Schema.Number.annotate({
      description: '"Could user use images without any link to Icons8 ?"',
    }),
    vector: Schema.Number.annotate({ description: '"Could user use images in vector formats ?"' }),
  }).annotate({
    description:
      'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
  }),
  id: Schema.Number.annotate({ description: 'unique icon identifier' }),
  name: Schema.String.annotate({ description: 'icon name' }),
  platform_code: Schema.String.annotate({ description: 'icon style' }),
  share: Schema.optionalKey(
    Schema.Struct({
      png: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'some raster images for share the icon',
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: 'short URL to use in twitter' }),
      ),
    }).annotate({ description: 'internal service attribute; some links to spread the world' }),
  ),
  subcategory: Schema.optionalKey(Schema.Struct({ api_code: Schema.String, name: Schema.String })),
  svg: Schema.String.annotate({ description: 'plain SVG content of icon' }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
    }),
  ),
  vector: Schema.optionalKey(
    Schema.Struct({
      eps: Schema.optionalKey(
        Schema.String.annotate({ description: 'absolute URL to file in EPS format' }),
      ),
      pdf: Schema.optionalKey(
        Schema.String.annotate({ description: 'absolute URL to file in PDF format' }),
      ),
      'svg-editable': Schema.optionalKey(
        Schema.String.annotate({ description: 'absolute URL to original SVG file' }),
      ),
      'svg-simplified': Schema.optionalKey(
        Schema.String.annotate({
          description: 'absolute URL to compressed and simplified SVG file',
        }),
      ),
    }).annotate({
      description:
        "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
    }),
  ),
})

export type CompactIconV3Item = Schema.Schema.Type<typeof CompactIconV3ItemSchema>

export const IconV3ItemSchema = (() => {
  const M0 = CompactIconV3ItemSchema
  const M1 = Schema.Struct({
    category: Schema.optionalKey(Schema.String),
    common_icon_id: Schema.Number.annotate({
      description:
        'identifier for group of the same icons in different styles; i.e. id of all "home" icons',
    }),
    created: Schema.String.annotate({ description: 'date (ISO8601 format) of icon was published' }),
    features: Schema.Struct({
      bitmap: Schema.Number.annotate({
        description: '"Could user use images in bitmap / raster formats in any size ?"',
      }),
      nolink: Schema.Number.annotate({
        description: '"Could user use images without any link to Icons8 ?"',
      }),
      vector: Schema.Number.annotate({
        description: '"Could user use images in vector formats ?"',
      }),
    }).annotate({
      description:
        'internal service attribute; internal information about icon features; private; depend on the rights of the current user',
    }),
    id: Schema.Number.annotate({ description: 'unique icon identifier' }),
    name: Schema.String.annotate({ description: 'icon name' }),
    platform_code: Schema.String.annotate({ description: 'icon style' }),
    share: Schema.optionalKey(
      Schema.Struct({
        png: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description: 'some raster images for share the icon',
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({ description: 'short URL to use in twitter' }),
        ),
      }).annotate({ description: 'internal service attribute; some links to spread the world' }),
    ),
    subcategory: Schema.optionalKey(
      Schema.Struct({ api_code: Schema.String, name: Schema.String }),
    ),
    svg: Schema.String.annotate({ description: 'plain SVG content of icon' }),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'internal service attribute; the meaning of this attribute is "Identifier of thread at Disquss"',
      }),
    ),
    vector: Schema.optionalKey(
      Schema.Struct({
        eps: Schema.optionalKey(
          Schema.String.annotate({ description: 'absolute URL to file in EPS format' }),
        ),
        pdf: Schema.optionalKey(
          Schema.String.annotate({ description: 'absolute URL to file in PDF format' }),
        ),
        'svg-editable': Schema.optionalKey(
          Schema.String.annotate({ description: 'absolute URL to original SVG file' }),
        ),
        'svg-simplified': Schema.optionalKey(
          Schema.String.annotate({
            description: 'absolute URL to compressed and simplified SVG file',
          }),
        ),
      }).annotate({
        description:
          "URLs to icon sources in different vector formats; private; depend on the current user and could be opened in user's browser only",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type IconV3Item = Schema.Schema.Type<typeof IconV3ItemSchema>

export const MetaSchema = Schema.Unknown

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const SearchSchema = Schema.Unknown

export type Search = Schema.Schema.Type<typeof SearchSchema>

export const TaskErrorSchema = Schema.Struct({
  code: Schema.Literals([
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
  ]).annotate({ description: 'error code' }),
  description: Schema.String.annotate({ description: 'human readable error message' }),
})

export type TaskError = Schema.Schema.Type<typeof TaskErrorSchema>

export const TaskResultSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'human readable description' }),
  ),
  id: Schema.String.annotate({ description: 'task identifier' }),
  results: Schema.optionalKey(
    Schema.Struct({
      zip: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL to webfont files in ZIP format' }),
      ),
    }),
  ),
  status: Schema.Literals([
    '`preparing+',
    'idle',
    'in_progress',
    'timeout',
    'complete',
    'failed',
  ]).annotate({ description: 'task status' }),
  type: Schema.Literals(['create_web_font', 'create_svg_set']).annotate({
    description: 'task type',
  }),
})

export type TaskResult = Schema.Schema.Type<typeof TaskResultSchema>

export const TotalV3ItemSchema = Schema.Struct({
  api_code: Schema.Literals([
    'ios7',
    'win8',
    'win10',
    'android',
    'androidL',
    'color',
    'office',
  ]).annotate({
    description: 'icons style code; in other places it named `plarform` or `platform_api_code`',
  }),
  name: Schema.String,
  total: Schema.Number,
})

export type TotalV3Item = Schema.Schema.Type<typeof TotalV3ItemSchema>

export const WebFontsSchema = Schema.Unknown

export type WebFonts = Schema.Schema.Type<typeof WebFontsSchema>

export const FromACollectionBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        auth: Schema.optionalKey(
          Schema.Struct({ hash: Schema.String.annotate({ description: 'Authorization hash' }) }),
        ),
        task: Schema.Struct({
          arguments: Schema.Struct({
            collection: Schema.String.annotate({ description: 'collection identifier' }),
            css_prefix: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('icons8')),
            ).annotate({ description: 'prefix for CSS rules, used to generate LESS/SCSS' }),
            css_rules_case: Schema.Literals(['lowercase', 'as_is'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('lowercase')))
              .annotate({ description: 'glyph names conversion rule' }),
            css_selector: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('.icons8-{{glyph}}')),
            ).annotate({
              description:
                'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
            }),
            font_name: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('font_icons8')),
            ).annotate({ description: 'name of iconic webfont' }),
          }),
        }),
      }).annotate({
        jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      platform: Schema.Literals([
        'ios7',
        'win8',
        'win10',
        'android',
        'androidL',
        'color',
        'office',
      ]),
      language: Schema.Literals([
        'en-US',
        'fr-FR',
        'de-DE',
        'it-IT',
        'pt-BR',
        'pl-PL',
        'ru-RU',
        'es-ES',
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      parameters: Schema.optionalKey(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String),
          platform: Schema.optionalKey(Schema.String),
        }).annotate({ description: 'copy of the input parameters from the request' }),
      ),
      result: Schema.optionalKey(
        Schema.Struct({ categories: Schema.optionalKey(Schema.Array(Schema.Unknown)) }).annotate({
          description: 'the result of operation',
        }),
      ),
    }),
  ),
})

export const getApiIconsetsV3CategoryCategoryCategorySubcategorySubcategoryAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        category: Schema.String,
        subcategory: Schema.String,
        amount: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        offset: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        platform: Schema.Literals([
          'ios7',
          'win8',
          'win10',
          'android',
          'androidL',
          'color',
          'office',
        ]),
        language: Schema.Literals([
          'en-US',
          'fr-FR',
          'de-DE',
          'it-IT',
          'pt-BR',
          'pl-PL',
          'ru-RU',
          'es-ES',
        ]),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        parameters: Schema.optionalKey(
          Schema.Struct({
            amount: Schema.optionalKey(Schema.Number),
            category: Schema.optionalKey(Schema.String),
            language: Schema.optionalKey(Schema.String),
            offset: Schema.optionalKey(Schema.String),
            platform: Schema.optionalKey(Schema.String),
            subcategory: Schema.optionalKey(Schema.String),
          }).annotate({ description: 'copy of the input parameters from the request' }),
        ),
        result: Schema.optionalKey(
          Schema.Struct({ category: Schema.optionalKey(Schema.Array(Schema.Unknown)) }).annotate({
            description: 'the result of operation',
          }),
        ),
      }),
    ),
  })

export const getApiIconsetsV3LatestTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        amount: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        offset: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        platform: Schema.Literals([
          'ios7',
          'win8',
          'win10',
          'android',
          'androidL',
          'color',
          'office',
        ]),
        language: Schema.Literals([
          'en-US',
          'fr-FR',
          'de-DE',
          'it-IT',
          'pt-BR',
          'pl-PL',
          'ru-RU',
          'es-ES',
        ]),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        parameters: Schema.optionalKey(
          Schema.Struct({
            amount: Schema.optionalKey(Schema.Number),
            language: Schema.optionalKey(Schema.String),
            offset: Schema.optionalKey(Schema.String),
            platform: Schema.optionalKey(Schema.String),
            term: Schema.optionalKey(Schema.String),
          }).annotate({ description: 'copy of the input parameters from the request' }),
        ),
        result: Schema.optionalKey(
          Schema.Struct({ latest: Schema.optionalKey(Schema.Array(Schema.Unknown)) }).annotate({
            description: 'the result of operation',
          }),
        ),
      }),
    ),
  })

export const getApiIconsetsV3SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        term: Schema.String,
        amount: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        exact_amount: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
        offset: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        platform: Schema.Literals([
          'ios7',
          'win8',
          'win10',
          'android',
          'androidL',
          'color',
          'office',
        ]),
        language: Schema.Literals([
          'en-US',
          'fr-FR',
          'de-DE',
          'it-IT',
          'pt-BR',
          'pl-PL',
          'ru-RU',
          'es-ES',
        ]),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        parameters: Schema.optionalKey(
          Schema.Struct({
            amount: Schema.optionalKey(Schema.Number),
            language: Schema.optionalKey(Schema.String),
            offset: Schema.optionalKey(Schema.String),
            platform: Schema.optionalKey(Schema.String),
            term: Schema.optionalKey(Schema.String),
          }).annotate({ description: 'copy of the input parameters from the request' }),
        ),
        result: Schema.optionalKey(
          Schema.Struct({ search: Schema.optionalKey(Schema.Array(Schema.Unknown)) }).annotate({
            description: 'the result of operation',
          }),
        ),
      }),
    ),
  })

export const getApiIconsetsV3TotalSinceSinceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ since: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      parameters: Schema.optionalKey(
        Schema.Struct({ since: Schema.optionalKey(Schema.String) }).annotate({
          description: 'copy of the input parameters from the request',
        }),
      ),
      result: Schema.optionalKey(
        Schema.Struct({ total: Schema.optionalKey(Schema.Array(Schema.Unknown)) }).annotate({
          description: 'the result of operation',
        }),
      ),
    }),
  ),
})

export const getApiIconsetsV4SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmountHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        term: Schema.String,
        amount: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        offset: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        platform: Schema.Literals([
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
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        language: Schema.Literals([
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
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        icons: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({ description: 'the result of operation' }),
        ),
        parameters: Schema.optionalKey(
          Schema.Struct({
            'amount `50`': Schema.optionalKey(Schema.String),
            language: Schema.optionalKey(Schema.String),
            offset: Schema.optionalKey(Schema.String),
            platform: Schema.optionalKey(Schema.String),
            term: Schema.optionalKey(Schema.String),
          }).annotate({ description: 'copy of the input parameters from the request' }),
        ),
      }),
    ),
  })

export const postApiTaskWebFontCollectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      auth: Schema.optionalKey(
        Schema.Struct({ hash: Schema.String.annotate({ description: 'Authorization hash' }) }),
      ),
      task: Schema.Struct({
        arguments: Schema.Struct({
          collection: Schema.String.annotate({ description: 'collection identifier' }),
          css_prefix: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('icons8')),
          ).annotate({ description: 'prefix for CSS rules, used to generate LESS/SCSS' }),
          css_rules_case: Schema.Literals(['lowercase', 'as_is'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('lowercase')))
            .annotate({ description: 'glyph names conversion rule' }),
          css_selector: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('.icons8-{{glyph}}')),
          ).annotate({
            description:
              'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
          }),
          font_name: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('font_icons8')),
          ).annotate({ description: 'name of iconic webfont' }),
        }),
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      result: Schema.optionalKey(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'human readable description' }),
          ),
          id: Schema.String.annotate({ description: 'task identifier' }),
          results: Schema.optionalKey(Schema.Struct({ zip: Schema.optionalKey(Schema.String) })),
          status: Schema.String.annotate({ description: 'task status' }),
          type: Schema.String.annotate({ description: 'task type' }),
        }),
      ),
    }),
  ),
})

export const postApiTaskWebFontIconsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      auth: Schema.optionalKey(
        Schema.Struct({ hash: Schema.String.annotate({ description: 'Authorization hash' }) }),
      ),
      task: Schema.Struct({
        arguments: Schema.Struct({
          collection: Schema.String.annotate({ description: 'collection identifier' }),
          css_prefix: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('icons8')),
          ).annotate({ description: 'prefix for CSS rules, used to generate LESS/SCSS' }),
          css_rules_case: Schema.Literals(['lowercase', 'as_is'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('lowercase')))
            .annotate({ description: 'glyph names conversion rule' }),
          css_selector: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('.icons8-{{glyph}}')),
          ).annotate({
            description:
              'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
          }),
          font_name: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('font_icons8')),
          ).annotate({ description: 'name of iconic webfont' }),
        }),
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      result: Schema.optionalKey(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'human readable description' }),
          ),
          id: Schema.String.annotate({ description: 'task identifier' }),
          results: Schema.optionalKey(Schema.Struct({ zip: Schema.optionalKey(Schema.String) })),
          status: Schema.String.annotate({ description: 'task status' }),
          type: Schema.String.annotate({ description: 'task type' }),
        }),
      ),
    }),
  ),
})
