import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  TotalsParams: t.Object({ since: t.String() }),
  TotalsResponse200: t.Object({
    parameters: t.Optional(
      t.Object(
        { since: t.Optional(t.String()) },
        { description: 'copy of the input parameters from the request' },
      ),
    ),
    result: t.Optional(
      t.Object(
        { total: t.Optional(t.Array(t.Unknown())) },
        { description: 'the result of operation' },
      ),
    ),
  }),
  FromACollectionBody: t.Object(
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
              font_name: t.String({
                description: 'name of iconic webfont',
                default: 'font_icons8',
              }),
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
  ),
  FromACollectionResponse200: t.Object({
    messages: t.Optional(t.Array(t.Unknown())),
    result: t.Optional(
      t.Object({
        description: t.Optional(t.String({ description: 'human readable description' })),
        id: t.String({ description: 'task identifier' }),
        results: t.Optional(t.Object({ zip: t.Optional(t.String()) })),
        status: t.String({ description: 'task status' }),
        type: t.String({ description: 'task type' }),
      }),
    ),
  }),
  FromSeparateIconsBody: t.Object(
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
              font_name: t.String({
                description: 'name of iconic webfont',
                default: 'font_icons8',
              }),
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
  ),
  FromSeparateIconsResponse200: t.Object({
    messages: t.Optional(t.Array(t.Unknown())),
    result: t.Optional(
      t.Object({
        description: t.Optional(t.String({ description: 'human readable description' })),
        id: t.String({ description: 'task identifier' }),
        results: t.Optional(t.Object({ zip: t.Optional(t.String()) })),
        status: t.String({ description: 'task status' }),
        type: t.String({ description: 'task type' }),
      }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
