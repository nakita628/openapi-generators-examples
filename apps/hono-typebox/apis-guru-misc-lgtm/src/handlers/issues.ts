import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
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
      'alert-key': Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
