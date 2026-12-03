import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LicenseRequestSchema, PatchedLicenseRequestSchema } from '../components'

export const enterpriseHandler = new Hono()
  .get(
    '/enterprise/license/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/enterprise/license/', tbValidator('json', LicenseRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/enterprise/license/:license_uuid/',
    tbValidator('param', Type.Object({ license_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprise/license/:license_uuid/',
    tbValidator('param', Type.Object({ license_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LicenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprise/license/:license_uuid/',
    tbValidator('param', Type.Object({ license_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/enterprise/license/:license_uuid/',
    tbValidator('param', Type.Object({ license_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedLicenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/:license_uuid/used_by/',
    tbValidator('param', Type.Object({ license_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/enterprise/license/install_id/', (c) => { throw new Error('Not implemented') })
  .get(
    '/enterprise/license/summary/',
    tbValidator(
      'query',
      Type.Object({
        cached: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprise/license/user_counts/',
    tbValidator(
      'query',
      Type.Object({
        count_steps: Type.Optional(Type.Array(Type.String({ minLength: 1 }), { maxItems: 20 })),
        end: Type.Optional(Type.String({ format: 'date-time' })),
        start: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
