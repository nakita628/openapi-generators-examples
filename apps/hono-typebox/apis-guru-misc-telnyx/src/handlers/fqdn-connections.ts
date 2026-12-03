import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateFqdnConnectionRequestSchema, UpdateFqdnConnectionRequestSchema } from '../components'

export const fqdnConnectionsHandler = new Hono()
  .get(
    '/fqdn_connections',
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
  .post('/fqdn_connections', tbValidator('json', CreateFqdnConnectionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/fqdn_connections/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/fqdn_connections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fqdn_connections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateFqdnConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
