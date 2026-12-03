import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const programmesHandler = new Hono()
  .get(
    '/programmes/:pid',
    tbValidator(
      'param',
      Type.Object({
        pid: Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
        initial_child_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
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
    '/programmes/:pid/episodes',
    tbValidator(
      'param',
      Type.Object({
        pid: Type.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
        initial_child_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
