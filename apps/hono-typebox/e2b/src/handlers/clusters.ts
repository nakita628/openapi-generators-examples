import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RigCapacityChangeSchema } from '../components'

export const clustersHandler = new Hono()
  .get(
    '/clusters/:clusterID/rigs',
    tbValidator('param', Type.Object({ clusterID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clusters/:clusterID/rigs/:rigID/capacity',
    tbValidator(
      'param',
      Type.Object({ clusterID: Type.String({ format: 'uuid' }), rigID: Type.String() }),
    ),
    tbValidator('json', RigCapacityChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:clusterID/rigs/instances/:instanceID',
    tbValidator(
      'param',
      Type.Object({ clusterID: Type.String({ format: 'uuid' }), instanceID: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        decrementDesired: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/instances',
    tbValidator(
      'param',
      Type.Object({ clusterID: Type.String({ format: 'uuid' }), rigID: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:clusterID/rigs/:rigID/errors',
    tbValidator(
      'param',
      Type.Object({ clusterID: Type.String({ format: 'uuid' }), rigID: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
