import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const categoriesJsonHandler = new Hono()
  .get(
    '/categories.json',
    tbValidator('query', Type.Object({ include_subcategories: Type.Optional(Type.Literal(true)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories.json',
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
