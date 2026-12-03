import { t, type UnwrapSchema } from 'elysia'
import { RefSchema, RefWithRefSchema } from '../../components/schemas'

export const PostModel = {
  postPostBody: t.Object({
    'object with `additionalProperties: true`': t.Optional(t.Object({})),
    'object with `additionalProperties: false` and no other properties': t.Optional(
      t.Object({}, { additionalProperties: false }),
    ),
    'object with `additionalProperties: { type: integer }`': t.Optional(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
    ),
    'object with `additionalProperties: { type: object, properties: ... }`': t.Optional(
      t.Record(
        t.String(),
        t.Object({
          code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          text: t.Optional(t.String()),
        }),
      ),
    ),
    'object with `additionalProperties: { type: object, properties: ... }` and custom title':
      t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              text: t.Optional(t.String()),
            },
            { title: 'This is a custom title' },
          ),
        ),
      ),
    'object with `additionalProperties: { type: array, items: { type: integer } }`': t.Optional(
      t.Record(t.String(), t.Array(t.Integer({ maximum: 9007199254740991 }))),
    ),
    'object with `additionalProperties: $ref, simple`': t.Optional(t.Record(t.String(), RefSchema)),
    'object with `additionalProperties: $ref, with $ref`': t.Optional(
      t.Record(t.String(), RefWithRefSchema),
    ),
    'object with `additionalPropeties` within an allOf': t.Optional(
      t.Intersect(
        [
          t.Object({ primitiveProperty: t.Optional(t.String()) }, { additionalProperties: false }),
          t.Object(
            { alt_primitiveProperty: t.Optional(t.String()) },
            { additionalProperties: false },
          ),
        ],
        {
          description:
            "Technically this is not valid to the spec. The `additionalProperties` rejections should cancel out each others new field but we indicate we want this to work by enabling [json-schema-merge-allof](https://npm.im/json-schema-merge-allof)'s `ignoreAdditionalProperties` option",
        },
      ),
    ),
  }),
  postPostResponse200: t.Object({
    'object with `additionalProperties: true`': t.Optional(t.Object({})),
    'object with `additionalProperties: { type: integer }`': t.Optional(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
    ),
    'object with `additionalProperties: { type: object, properties: ... }`': t.Optional(
      t.Record(
        t.String(),
        t.Object({
          code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          text: t.Optional(t.String()),
        }),
      ),
    ),
    'object with `additionalProperties: { type: object, properties: ... }` and custom title':
      t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              text: t.Optional(t.String()),
            },
            { title: 'This is a custom title' },
          ),
        ),
      ),
    'object with `additionalProperties: { type: array, items: { type: integer } }`': t.Optional(
      t.Record(t.String(), t.Array(t.Integer({ maximum: 9007199254740991 }))),
    ),
    'object with `additionalProperties: $ref, simple`': t.Optional(t.Record(t.String(), RefSchema)),
    'object with `additionalProperties: $ref, with $ref`': t.Optional(
      t.Record(t.String(), RefWithRefSchema),
    ),
  }),
} as const

export type PostModel = { [k in keyof typeof PostModel]: UnwrapSchema<(typeof PostModel)[k]> }
