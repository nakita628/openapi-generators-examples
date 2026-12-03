import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TokenCreatePayloadSchema } from '../components'

export const uploadTokensHandler = new Hono()
  .get(
    '/upload-tokens',
    tbValidator(
      'query',
      Type.Object({
        sortBy: Type.Optional(Type.Union([Type.Literal('createdAt'), Type.Literal('ttl')])),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        currentPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
  .post('/upload-tokens', tbValidator('json', TokenCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/upload-tokens/:uploadToken',
    tbValidator('param', Type.Object({ uploadToken: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/upload-tokens/:uploadToken',
    tbValidator('param', Type.Object({ uploadToken: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
