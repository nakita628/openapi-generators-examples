import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DashboardRestApiPostSchema, DashboardRestApiPutSchema } from '../components'

export const dashboardHandler = new Hono()
  .get('/dashboard/', (c) => { throw new Error('Not implemented') })
  .post('/dashboard/', tbValidator('json', DashboardRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/dashboard/', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/_info', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/export/', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/favorite_status/', (c) => { throw new Error('Not implemented') })
  .post(
    '/dashboard/import/',
    tbValidator(
      'form',
      Type.Object({
        formData: Type.Optional(Type.String({ description: 'upload file (ZIP or JSON)' })),
        overwrite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        passwords: Type.Optional(
          Type.String({ description: 'JSON map of passwords for each file' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug/charts',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug/datasets',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboard/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DashboardRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboard/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:pk/thumbnail/:digest/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        digest: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
