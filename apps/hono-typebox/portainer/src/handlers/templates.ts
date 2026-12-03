import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/file',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
  .get(
    '/templates/helm',
    tbValidator(
      'query',
      Type.Object({
        repo: Type.String(),
        chart: Type.Optional(Type.String()),
        useCache: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/helm/:command',
    tbValidator('param', Type.Object({ command: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        repo: Type.Optional(Type.String()),
        chart: Type.String(),
        version: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
