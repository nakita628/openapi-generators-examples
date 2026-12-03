import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const codereviewsHandler = new Hono()
  .post(
    '/codereviews/:project-id',
    tbValidator(
      'param',
      Type.Object({
        'project-id': Codec(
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
    tbValidator(
      'query',
      Type.Object({
        base: Type.String(),
        'external-id': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'review-url': Type.Optional(Type.String()),
        'callback-url': Type.Optional(Type.String()),
        'callback-secret': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/codereviews/:review-id',
    tbValidator('param', Type.Object({ 'review-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
