import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CategorySchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    tbValidator('json', Type.Intersect([CategorySchema, Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    tbValidator('json', CategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('header', Type.Object({ 'x-readme-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
