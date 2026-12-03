import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RefSchema = type('number.integer')

export type Ref = typeof RefSchema.infer

export const RefWithRefSchema = type({
  'code?': 'number.integer',
  'text?': 'string',
  'array?': type(RefSchema).array(),
})

export type RefWithRef = typeof RefWithRefSchema.infer

export const postPostHandler = defineHandler({
  json: {
    '~standard': type({
      'object with `additionalProperties: true`?': 'unknown',
      'object with `additionalProperties: false` and no other properties?': type({ '+': 'reject' }),
      'object with `additionalProperties: { type: integer }`?': type({
        '[string]': 'number.integer',
      }),
      'object with `additionalProperties: { type: object, properties: ... }`?': type({
        '[string]': type({ 'code?': 'number.integer', 'text?': 'string' }),
      }),
      'object with `additionalProperties: { type: object, properties: ... }` and custom title?':
        type({ '[string]': type({ 'code?': 'number.integer', 'text?': 'string' }) }),
      'object with `additionalProperties: { type: array, items: { type: integer } }`?': type({
        '[string]': 'number.integer[]',
      }),
      'object with `additionalProperties: $ref, simple`?': type({ '[string]': RefSchema }),
      'object with `additionalProperties: $ref, with $ref`?': type({
        '[string]': RefWithRefSchema,
      }),
      'object with `additionalPropeties` within an allOf?': type(
        type({ 'primitiveProperty?': 'string', '+': 'reject' }),
      )
        .and(type({ 'alt_primitiveProperty?': 'string', '+': 'reject' }))
        .describe(
          "Technically this is not valid to the spec. The `additionalProperties` rejections should cancel out each others new field but we indicate we want this to work by enabling [json-schema-merge-allof](https://npm.im/json-schema-merge-allof)'s `ignoreAdditionalProperties` option",
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'object with `additionalProperties: true`?': 'unknown',
      'object with `additionalProperties: { type: integer }`?': type({
        '[string]': 'number.integer',
      }),
      'object with `additionalProperties: { type: object, properties: ... }`?': type({
        '[string]': type({ 'code?': 'number.integer', 'text?': 'string' }),
      }),
      'object with `additionalProperties: { type: object, properties: ... }` and custom title?':
        type({ '[string]': type({ 'code?': 'number.integer', 'text?': 'string' }) }),
      'object with `additionalProperties: { type: array, items: { type: integer } }`?': type({
        '[string]': 'number.integer[]',
      }),
      'object with `additionalProperties: $ref, simple`?': type({ '[string]': RefSchema }),
      'object with `additionalProperties: $ref, with $ref`?': type({
        '[string]': RefWithRefSchema,
      }),
    })['~standard'],
  },
})
