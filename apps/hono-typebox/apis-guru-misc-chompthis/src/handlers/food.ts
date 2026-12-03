import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const foodHandler = new Hono()
  .get(
    '/food/branded/barcode.php',
    tbValidator('query', Type.Object({ code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/branded/name.php',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        limit: Type.Optional(
          Type.Union([
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
            Type.Literal(5),
            Type.Literal(6),
            Type.Literal(7),
            Type.Literal(8),
            Type.Literal(9),
            Type.Literal(10),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/branded/search.php',
    tbValidator(
      'query',
      Type.Object({
        allergen: Type.Optional(Type.String()),
        brand: Type.Optional(Type.String()),
        category: Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
        diet: Type.Optional(
          Type.Union([
            Type.Literal('Vegan'),
            Type.Literal('Vegetarian'),
            Type.Literal('Gluten Free'),
          ]),
        ),
        ingredient: Type.Optional(Type.String()),
        keyword: Type.Optional(Type.String()),
        mineral: Type.Optional(Type.String()),
        nutrient: Type.Optional(Type.String()),
        palm_oil: Type.Optional(Type.String()),
        trace: Type.Optional(Type.String()),
        vitamin: Type.Optional(Type.String()),
        limit: Type.Optional(
          Type.Union([
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
            Type.Literal(5),
            Type.Literal(6),
            Type.Literal(7),
            Type.Literal(8),
            Type.Literal(9),
            Type.Literal(10),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredient/search.php',
    tbValidator(
      'query',
      Type.Object({
        find: Type.String(),
        limit: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
