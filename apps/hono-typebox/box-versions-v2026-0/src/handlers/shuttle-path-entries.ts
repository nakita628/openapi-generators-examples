import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const shuttlePathEntriesHandler = new Hono().get(
  '/shuttle_path_entries',
  tbValidator(
    'query',
    Type.Object({
      job_id: Type.String(),
      side: Type.Union([Type.Literal('source'), Type.Literal('target')]),
      path: Type.Optional(Type.String({ minLength: 1 })),
      path_id: Type.Optional(Type.String()),
      account_email: Type.Optional(Type.String()),
      marker: Type.Optional(Type.String()),
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 1000,
            () => 'must be <= 1000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
  (c) => { throw new Error('Not implemented') },
)
