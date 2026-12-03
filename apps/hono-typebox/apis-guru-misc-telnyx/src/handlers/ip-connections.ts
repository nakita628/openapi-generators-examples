import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateIpConnectionRequestSchema, UpdateIpConnectionRequestSchema } from '../components'

export const ipConnectionsHandler = new Hono()
  .get(
    '/ip_connections',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[connection_name][contains]': Type.Optional(Type.String()),
        'filter[outbound.outbound_voice_profile_id]': Type.Optional(
          Type.String({ examples: ['1293384261075731499'] }),
        ),
        sort: Type.Optional(
          Type.Union(
            [Type.Literal('created_at'), Type.Literal('connection_name'), Type.Literal('active')],
            { examples: ['connection_name'], default: 'created_at' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ip_connections', tbValidator('json', CreateIpConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ip_connections/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/ip_connections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ip_connections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateIpConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
