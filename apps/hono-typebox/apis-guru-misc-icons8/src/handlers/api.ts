import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/iconsets/v3/categories?platform=:platform&language=:language',
    tbValidator(
      'param',
      Type.Object({
        platform: Type.Union([
          Type.Literal('ios7'),
          Type.Literal('win8'),
          Type.Literal('win10'),
          Type.Literal('android'),
          Type.Literal('androidL'),
          Type.Literal('color'),
          Type.Literal('office'),
        ]),
        language: Type.Union([
          Type.Literal('en-US'),
          Type.Literal('fr-FR'),
          Type.Literal('de-DE'),
          Type.Literal('it-IT'),
          Type.Literal('pt-BR'),
          Type.Literal('pl-PL'),
          Type.Literal('ru-RU'),
          Type.Literal('es-ES'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/category?category=:category&subcategory=:subcategory&amount=:amount&offset=:offset&platform=:platform&language=:language',
    tbValidator(
      'param',
      Type.Object({
        category: Type.String(),
        subcategory: Type.String(),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '25',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        platform: Type.Union([
          Type.Literal('ios7'),
          Type.Literal('win8'),
          Type.Literal('win10'),
          Type.Literal('android'),
          Type.Literal('androidL'),
          Type.Literal('color'),
          Type.Literal('office'),
        ]),
        language: Type.Union([
          Type.Literal('en-US'),
          Type.Literal('fr-FR'),
          Type.Literal('de-DE'),
          Type.Literal('it-IT'),
          Type.Literal('pt-BR'),
          Type.Literal('pl-PL'),
          Type.Literal('ru-RU'),
          Type.Literal('es-ES'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/latest?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language',
    tbValidator(
      'param',
      Type.Object({
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '25',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        platform: Type.Union([
          Type.Literal('ios7'),
          Type.Literal('win8'),
          Type.Literal('win10'),
          Type.Literal('android'),
          Type.Literal('androidL'),
          Type.Literal('color'),
          Type.Literal('office'),
        ]),
        language: Type.Union([
          Type.Literal('en-US'),
          Type.Literal('fr-FR'),
          Type.Literal('de-DE'),
          Type.Literal('it-IT'),
          Type.Literal('pt-BR'),
          Type.Literal('pl-PL'),
          Type.Literal('ru-RU'),
          Type.Literal('es-ES'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    tbValidator(
      'param',
      Type.Object({
        term: Type.String(),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '25',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        exact_amount: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        platform: Type.Union([
          Type.Literal('ios7'),
          Type.Literal('win8'),
          Type.Literal('win10'),
          Type.Literal('android'),
          Type.Literal('androidL'),
          Type.Literal('color'),
          Type.Literal('office'),
        ]),
        language: Type.Union([
          Type.Literal('en-US'),
          Type.Literal('fr-FR'),
          Type.Literal('de-DE'),
          Type.Literal('it-IT'),
          Type.Literal('pt-BR'),
          Type.Literal('pl-PL'),
          Type.Literal('ru-RU'),
          Type.Literal('es-ES'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v3/total?since=:since',
    tbValidator('param', Type.Object({ since: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/iconsets/v4/search?term=:term&amount=:amount&offset=:offset&platform=:platform&language=:language&exact_amount=:exact_amount',
    tbValidator(
      'param',
      Type.Object({
        term: Type.String(),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '50',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        platform: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('ios7'),
              Type.Literal('ios11'),
              Type.Literal('win8'),
              Type.Literal('win10'),
              Type.Literal('android'),
              Type.Literal('androidL'),
              Type.Literal('color'),
              Type.Literal('office'),
              Type.Literal('ultraviolet'),
              Type.Literal('nolan'),
              Type.Literal('p1em'),
              Type.Literal('dotty'),
              Type.Literal('dusk'),
              Type.Literal('Dusk_Wired'),
              Type.Literal('cotton'),
              Type.Literal('doodle'),
              Type.Literal('flat_round'),
            ],
            { default: 'all' },
          ),
        ),
        language: Type.Optional(
          Type.Union(
            [
              Type.Literal('en-US'),
              Type.Literal('fr-FR'),
              Type.Literal('de-DE'),
              Type.Literal('it-IT'),
              Type.Literal('pt-BR'),
              Type.Literal('pl-PL'),
              Type.Literal('ru-RU'),
              Type.Literal('es-ES'),
              Type.Literal('zh-CN'),
              Type.Literal('ja-JP'),
            ],
            { default: 'en-US' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/collection',
    tbValidator(
      'json',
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
                    Type.String({ description: 'name of iconic webfont', default: 'font_icons8' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/task/web-font/icons',
    tbValidator(
      'json',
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
                    Type.String({ description: 'name of iconic webfont', default: 'font_icons8' }),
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
    (c) => { throw new Error('Not implemented') },
  )
