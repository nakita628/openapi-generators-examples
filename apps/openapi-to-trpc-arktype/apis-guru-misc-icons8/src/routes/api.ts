import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiIconsetsV3CategoriesPlatformPlatformLanguageLanguage: t.procedure
    .input(
      type({
        platform: "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
        language: "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
      }),
    )
    .output(
      type({
        'parameters?': type({ 'language?': 'string', 'platform?': 'string' }).describe(
          'copy of the input parameters from the request',
        ),
        'result?': type({ 'categories?': 'unknown[]' }).describe('the result of operation'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIconsetsV3CategoryCategoryCategorySubcategorySubcategoryAmountAmountOffsetOffsetPlatformPlatformLanguageLanguage:
    t.procedure
      .input(
        type({
          category: 'string',
          subcategory: 'string',
          amount: 'number',
          offset: 'number',
          platform: "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
          language: "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
        }),
      )
      .output(
        type({
          'parameters?': type({
            'amount?': 'number',
            'category?': 'string',
            'language?': 'string',
            'offset?': 'string',
            'platform?': 'string',
            'subcategory?': 'string',
          }).describe('copy of the input parameters from the request'),
          'result?': type({ 'category?': 'unknown[]' }).describe('the result of operation'),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3LatestTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguage:
    t.procedure
      .input(
        type({
          amount: 'number',
          offset: 'number',
          platform: "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
          language: "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
        }),
      )
      .output(
        type({
          'parameters?': type({
            'amount?': 'number',
            'language?': 'string',
            'offset?': 'string',
            'platform?': 'string',
            'term?': 'string',
          }).describe('copy of the input parameters from the request'),
          'result?': type({ 'latest?': 'unknown[]' }).describe('the result of operation'),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmount:
    t.procedure
      .input(
        type({
          term: 'string',
          amount: 'number',
          exact_amount: 'boolean',
          offset: 'number',
          platform: "'ios7' | 'win8' | 'win10' | 'android' | 'androidL' | 'color' | 'office'",
          language: "'en-US' | 'fr-FR' | 'de-DE' | 'it-IT' | 'pt-BR' | 'pl-PL' | 'ru-RU' | 'es-ES'",
        }),
      )
      .output(
        type({
          'parameters?': type({
            'amount?': 'number',
            'language?': 'string',
            'offset?': 'string',
            'platform?': 'string',
            'term?': 'string',
          }).describe('copy of the input parameters from the request'),
          'result?': type({ 'search?': 'unknown[]' }).describe('the result of operation'),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3TotalSinceSince: t.procedure
    .input(type({ since: 'string' }))
    .output(
      type({
        'parameters?': type({ 'since?': 'string' }).describe(
          'copy of the input parameters from the request',
        ),
        'result?': type({ 'total?': 'unknown[]' }).describe('the result of operation'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIconsetsV4SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmount:
    t.procedure
      .input(
        type({
          term: 'string',
          amount: 'number',
          offset: 'number',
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
        }),
      )
      .output(
        type({
          'icons?': type('unknown[]').describe('the result of operation'),
          'parameters?': type({
            'amount `50`?': 'string',
            'language?': 'string',
            'offset?': 'string',
            'platform?': 'string',
            'term?': 'string',
          }).describe('copy of the input parameters from the request'),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiTaskWebFontCollection: t.procedure
    .input(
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
    )
    .output(
      type({
        'messages?': 'unknown[]',
        'result?': type({
          'description?': type('string').describe('human readable description'),
          id: type('string').describe('task identifier'),
          'results?': type({ 'zip?': 'string' }),
          status: type('string').describe('task status'),
          type: type('string').describe('task type'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskWebFontIcons: t.procedure
    .input(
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
    )
    .output(
      type({
        'messages?': 'unknown[]',
        'result?': type({
          'description?': type('string').describe('human readable description'),
          id: type('string').describe('task identifier'),
          'results?': type({ 'zip?': 'string' }),
          status: type('string').describe('task status'),
          type: type('string').describe('task type'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
