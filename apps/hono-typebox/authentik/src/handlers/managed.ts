import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BlueprintInstanceRequestSchema,
  BlueprintUploadRequestSchema,
  PatchedBlueprintInstanceRequestSchema,
} from '../components'

export const managedHandler = new Hono()
  .get(
    '/managed/blueprints/',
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
        path: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/managed/blueprints/', tbValidator('json', BlueprintInstanceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/managed/blueprints/:instance_uuid/',
    tbValidator('param', Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/managed/blueprints/:instance_uuid/',
    tbValidator('param', Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', BlueprintInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/managed/blueprints/:instance_uuid/',
    tbValidator('param', Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/managed/blueprints/:instance_uuid/',
    tbValidator('param', Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedBlueprintInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/:instance_uuid/apply/',
    tbValidator('param', Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/:instance_uuid/used_by/',
    tbValidator('param', Type.Object({ instance_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/managed/blueprints/available/', (c) => { throw new Error('Not implemented') })
  .post('/managed/blueprints/import/', tbValidator('form', BlueprintUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/managed/blueprints/validate/',
    tbValidator('form', BlueprintUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
