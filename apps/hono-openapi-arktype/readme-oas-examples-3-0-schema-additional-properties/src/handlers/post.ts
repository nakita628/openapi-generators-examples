import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { RefSchema, RefWithRefSchema } from '../components'

export const postHandler = new Hono().post(
  '/post',
  describeRoute({
    summary: 'Should allow additionalProperties in JSON schema',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'object with `additionalProperties: true`?': 'unknown',
                'object with `additionalProperties: { type: integer }`?': type({
                  '[string]': 'number.integer',
                }),
                'object with `additionalProperties: { type: object, properties: ... }`?': type({
                  '[string]': type({ 'code?': 'number.integer', 'text?': 'string' }),
                }),
                'object with `additionalProperties: { type: object, properties: ... }` and custom title?':
                  type({ '[string]': type({ 'code?': 'number.integer', 'text?': 'string' }) }),
                'object with `additionalProperties: { type: array, items: { type: integer } }`?':
                  type({ '[string]': 'number.integer[]' }),
                'object with `additionalProperties: $ref, simple`?': type({
                  '[string]': RefSchema,
                }),
                'object with `additionalProperties: $ref, with $ref`?': type({
                  '[string]': RefWithRefSchema,
                }),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    type({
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
