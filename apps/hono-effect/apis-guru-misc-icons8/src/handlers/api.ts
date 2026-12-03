import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/iconsets/v3/categories?platform=:platform&language=:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/category?category=:category&subcategory=:subcategory&amount=:amount&offset=:offset&platform=:platform&language=:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/latest?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/total?since=:since',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ since: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v4/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/collection',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/icons',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
