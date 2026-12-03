import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const targetsHandler = new Hono()
  .get(
    '/targets',
    tbValidator(
      'query',
      Type.Object({
        scrapePool: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/metadata',
    tbValidator(
      'query',
      Type.Object({
        match_target: Type.Optional(Type.String()),
        metric: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/relabel_steps',
    tbValidator('query', Type.Object({ scrapePool: Type.String(), labels: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
