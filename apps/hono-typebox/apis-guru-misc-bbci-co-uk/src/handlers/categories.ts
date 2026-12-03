import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    tbValidator('param', Type.Object({ category: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/episodes',
    tbValidator('param', Type.Object({ category: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
        page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        per_page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        sort: Type.Optional(Type.Union([Type.Literal('recent'), Type.Literal('popular')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/highlights',
    tbValidator('param', Type.Object({ category: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
        mixin: Type.Optional(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/programmes',
    tbValidator('param', Type.Object({ category: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
        page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        per_page: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
