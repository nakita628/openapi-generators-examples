import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RefSchema = v.pipe(v.number(), v.integer())

export type Ref = v.InferOutput<typeof RefSchema>

export const RefWithRefSchema = v.partial(
  v.object({ code: v.pipe(v.number(), v.integer()), text: v.string(), array: v.array(RefSchema) }),
)

export type RefWithRef = v.InferOutput<typeof RefWithRefSchema>

export const postPostHandler = defineHandler({
  json: v.partial(
    v.object({
      'object with `additionalProperties: true`': v.any(),
      'object with `additionalProperties: false` and no other properties': v.partial(
        v.strictObject({}),
      ),
      'object with `additionalProperties: { type: integer }`': v.record(
        v.string(),
        v.pipe(v.number(), v.integer()),
      ),
      'object with `additionalProperties: { type: object, properties: ... }`': v.record(
        v.string(),
        v.partial(v.object({ code: v.pipe(v.number(), v.integer()), text: v.string() })),
      ),
      'object with `additionalProperties: { type: object, properties: ... }` and custom title':
        v.record(
          v.string(),
          v.partial(v.object({ code: v.pipe(v.number(), v.integer()), text: v.string() })),
        ),
      'object with `additionalProperties: { type: array, items: { type: integer } }`': v.record(
        v.string(),
        v.array(v.pipe(v.number(), v.integer())),
      ),
      'object with `additionalProperties: $ref, simple`': v.record(v.string(), RefSchema),
      'object with `additionalProperties: $ref, with $ref`': v.record(v.string(), RefWithRefSchema),
      'object with `additionalPropeties` within an allOf': v.pipe(
        v.intersect([
          v.partial(v.strictObject({ primitiveProperty: v.string() })),
          v.partial(v.strictObject({ alt_primitiveProperty: v.string() })),
        ]),
        v.description(
          "Technically this is not valid to the spec. The `additionalProperties` rejections should cancel out each others new field but we indicate we want this to work by enabling [json-schema-merge-allof](https://npm.im/json-schema-merge-allof)'s `ignoreAdditionalProperties` option",
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      'object with `additionalProperties: true`': v.any(),
      'object with `additionalProperties: { type: integer }`': v.record(
        v.string(),
        v.pipe(v.number(), v.integer()),
      ),
      'object with `additionalProperties: { type: object, properties: ... }`': v.record(
        v.string(),
        v.partial(v.object({ code: v.pipe(v.number(), v.integer()), text: v.string() })),
      ),
      'object with `additionalProperties: { type: object, properties: ... }` and custom title':
        v.record(
          v.string(),
          v.partial(v.object({ code: v.pipe(v.number(), v.integer()), text: v.string() })),
        ),
      'object with `additionalProperties: { type: array, items: { type: integer } }`': v.record(
        v.string(),
        v.array(v.pipe(v.number(), v.integer())),
      ),
      'object with `additionalProperties: $ref, simple`': v.record(v.string(), RefSchema),
      'object with `additionalProperties: $ref, with $ref`': v.record(v.string(), RefWithRefSchema),
    }),
  ),
})
