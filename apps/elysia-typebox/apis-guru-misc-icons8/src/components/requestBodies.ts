import { t } from 'elysia'

export const FromACollectionBodyRequestBodySchema = t.Object(
  {
    auth: t.Optional(t.Object({ hash: t.String({ description: 'Authorization hash' }) })),
    task: t.Optional(
      t.Object({
        arguments: t.Optional(
          t.Object({
            collection: t.String({ description: 'collection identifier' }),
            css_prefix: t.Optional(
              t.String({
                description: 'prefix for CSS rules, used to generate LESS/SCSS',
                default: 'icons8',
              }),
            ),
            css_rules_case: t.Optional(
              t.UnionEnum(['lowercase', 'as_is'], {
                description: 'glyph names conversion rule',
                default: 'lowercase',
              }),
            ),
            css_selector: t.Optional(
              t.String({
                description:
                  'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                default: '.icons8-{{glyph}}',
              }),
            ),
            font_name: t.String({ description: 'name of iconic webfont', default: 'font_icons8' }),
          }),
        ),
      }),
    ),
  },
  {
    example: {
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
  },
)
