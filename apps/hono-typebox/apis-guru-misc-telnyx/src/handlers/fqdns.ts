import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateFqdnRequestSchema, UpdateFqdnRequestSchema } from '../components'

export const fqdnsHandler = new Hono()
  .get(
    '/fqdns',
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
        'filter[connection_id]': Type.Optional(Type.String()),
        'filter[fqdn]': Type.Optional(Type.String({ examples: ['example.com'] })),
        'filter[port]': Type.Optional(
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
        'filter[dns_record_type]': Type.Optional(Type.String({ examples: ['a'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fqdns', tbValidator('json', CreateFqdnRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fqdns/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['1517907029795014409'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fqdns/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['1517907029795014409'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fqdns/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['1517907029795014409'] }) })),
    tbValidator('json', UpdateFqdnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
