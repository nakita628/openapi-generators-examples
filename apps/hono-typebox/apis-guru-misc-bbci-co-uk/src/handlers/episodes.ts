import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const episodesHandler = new Hono()
  .get(
    '/episodes/:pid',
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
        mixin: Type.Optional(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/next',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/postrolls',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/prerolls',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/episodes/:pid/recommendations',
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
