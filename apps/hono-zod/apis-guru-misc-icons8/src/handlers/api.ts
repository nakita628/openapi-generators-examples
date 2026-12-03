import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/iconsets/v3/categories?platform=:platform&language=:language',
    sValidator(
      'param',
      z.object({
        platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/category?category=:category&subcategory=:subcategory&amount=:amount&offset=:offset&platform=:platform&language=:language',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/latest?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/total?since=:since',
    sValidator('param', z.object({ since: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v4/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    sValidator(
      'param',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/collection',
    sValidator(
      'json',
      z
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/icons',
    sValidator(
      'json',
      z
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
