import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const teachersHandler = new Hono()
  .get(
    '/teachers',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        starting_after: Type.Optional(Type.String()),
        ending_before: Type.Optional(Type.String()),
        where: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id/district',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id/grade_levels',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/teachers/:id/school', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/teachers/:id/sections',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        starting_after: Type.Optional(Type.String()),
        ending_before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teachers/:id/students',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        starting_after: Type.Optional(Type.String()),
        ending_before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
