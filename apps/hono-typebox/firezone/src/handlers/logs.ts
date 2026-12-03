import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const logsHandler = new Hono()
  .get('/logs/:log_id', tbValidator('param', Type.Object({ log_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/logs',
    tbValidator(
      'query',
      Type.Object({
        type: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        page_cursor: Type.Optional(Type.String()),
        begin: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        actor_id: Type.Optional(Type.String()),
        actor_email: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
