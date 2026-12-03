import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const categoriesHandler = new Hono().put(
  '/categories/:id.json',
  tbValidator(
    'param',
    Type.Object({
      id: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  tbValidator(
    'json',
    Type.Object(
      {
        allow_badges: Type.Optional(Type.Boolean()),
        color: Type.Optional(Type.String({ examples: ['49d9e9'] })),
        form_template_ids: Type.Optional(Type.Array(Type.Any())),
        name: Type.String(),
        parent_category_id: Type.Optional(Type.Integer()),
        permissions: Type.Optional(
          Type.Object({
            everyone: Type.Optional(Type.Integer({ examples: [1] })),
            staff: Type.Optional(Type.Integer()),
          }),
        ),
        search_priority: Type.Optional(Type.Integer()),
        slug: Type.Optional(Type.String()),
        text_color: Type.Optional(Type.String({ examples: ['f0fcfd'] })),
        topic_featured_links_allowed: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
