import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const srchHandler = new Hono()
  .get(
    '/srch/w/:workspace/index/search/job',
    tbValidator('param', Type.Object({ workspace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search_query: Type.String(),
        pagination_offset: Type.Optional(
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
    '/srch/index/search/service_logs',
    tbValidator(
      'query',
      Type.Object({
        search_query: Type.String(),
        mode: Type.String(),
        worker_group: Type.Optional(Type.String()),
        hostname: Type.String(),
        min_ts: Type.Optional(Type.String({ format: 'date-time' })),
        max_ts: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/srch/index/search/count_service_logs',
    tbValidator(
      'query',
      Type.Object({
        search_query: Type.String(),
        min_ts: Type.Optional(Type.String({ format: 'date-time' })),
        max_ts: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/srch/index/storage/disk', (c) => { throw new Error('Not implemented') })
