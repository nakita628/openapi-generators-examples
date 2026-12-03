import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/iconsets/v3/categories?platform=:platform&language=:language',
    sValidator(
      'param',
      v.object({
        platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: v.picklist([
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/category?category=:category&subcategory=:subcategory&amount=:amount&offset=:offset&platform=:platform&language=:language',
    sValidator(
      'param',
      v.object({
        category: v.string(),
        subcategory: v.string(),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: v.picklist([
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/latest?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language',
    sValidator(
      'param',
      v.object({
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: v.picklist([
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    sValidator(
      'param',
      v.object({
        term: v.string(),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        exact_amount: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: v.picklist([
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/total?since=:since',
    sValidator('param', v.object({ since: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v4/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    sValidator(
      'param',
      v.object({
        term: v.string(),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        platform: v.optional(
          v.picklist([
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
          ]),
          'all',
        ),
        language: v.optional(
          v.picklist([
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
          ]),
          'en-US',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/collection',
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/icons',
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
