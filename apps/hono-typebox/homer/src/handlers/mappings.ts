import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MappingSchemaSchema } from '../components'

export const mappingsHandler = new Hono()
  .get(
    '/mappings',
    tbValidator(
      'query',
      Type.Object({
        'page[limit]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[cursor]': Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        'filter[profile]': Type.Optional(Type.String()),
        'filter[hepid]': Type.Optional(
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
        'filter[hep_alias]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/mappings', tbValidator('json', MappingSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mappings/:mappingId',
    tbValidator('param', Type.Object({ mappingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mappings/:mappingId',
    tbValidator('param', Type.Object({ mappingId: Type.String() })),
    tbValidator('json', MappingSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mappings/:mappingId',
    tbValidator('param', Type.Object({ mappingId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/fields',
    tbValidator(
      'query',
      Type.Object({
        hepid: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        profile: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
