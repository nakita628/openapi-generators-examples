import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MetadataSchema, OperationOverrideDTOSchema } from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        size: Type.Optional(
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
  .get('/services/count', (c) => { throw new Error('Not implemented') })
  .get('/services/labels', (c) => { throw new Error('Not implemented') })
  .get(
    '/services/search',
    tbValidator('query', Type.Object({ queryMap: Type.Record(Type.String(), Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        messages: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/services/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/services/:id/metadata',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/operation',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ operationName: Type.String() })),
    tbValidator('json', OperationOverrideDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
