import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const statusHandler = new Hono()
  .get('/status/config', (c) => { throw new Error('Not implemented') })
  .get('/status/runtimeinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/tsdb',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/status/tsdb/blocks', (c) => { throw new Error('Not implemented') })
  .get('/status/walreplay', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/self_metrics',
    tbValidator('query', Type.Object({ metric_name_pattern: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
