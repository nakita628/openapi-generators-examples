import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateAppRequestSchema,
  CreateLeaseRequestSchema,
  CreateMachineRequestSchema,
  CreateVolumeRequestSchema,
  ExtendVolumeRequestSchema,
  MachineExecRequestSchema,
  SignalRequestSchema,
  StopRequestSchema,
  UpdateMachineRequestSchema,
  UpdateVolumeRequestSchema,
} from '../components'

export const appsHandler = new Hono()
  .get('/apps', tbValidator('query', Type.Object({ org_slug: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/apps', tbValidator('json', CreateAppRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/apps/:app_name', tbValidator('param', Type.Object({ app_name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/apps/:app_name',
    tbValidator('param', Type.Object({ app_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines',
    tbValidator('param', Type.Object({ app_name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        region: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines',
    tbValidator('param', Type.Object({ app_name: Type.String() })),
    tbValidator('json', CreateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    tbValidator('json', UpdateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/cordon',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    tbValidator('json', MachineExecRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/lease',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/lease',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    tbValidator('json', CreateLeaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/lease',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    tbValidator(
      'param',
      Type.Object({ app_name: Type.String(), machine_id: Type.String(), key: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    tbValidator(
      'param',
      Type.Object({ app_name: Type.String(), machine_id: Type.String(), key: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ sort_by: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/restart',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    tbValidator('query', Type.Object({ timeout: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/signal',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    tbValidator('json', SignalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/start',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/stop',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    tbValidator('json', StopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/uncordon',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/wait',
    tbValidator('param', Type.Object({ app_name: Type.String(), machine_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        instance_id: Type.Optional(Type.String()),
        timeout: Type.Optional(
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
        state: Type.Optional(
          Type.Union([Type.Literal('started'), Type.Literal('stopped'), Type.Literal('destroyed')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes',
    tbValidator('param', Type.Object({ app_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes',
    tbValidator('param', Type.Object({ app_name: Type.String() })),
    tbValidator('json', CreateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id',
    tbValidator('param', Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id',
    tbValidator('param', Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    tbValidator('json', UpdateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/volumes/:volume_id',
    tbValidator('param', Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apps/:app_name/volumes/:volume_id/extend',
    tbValidator('param', Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    tbValidator('json', ExtendVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    tbValidator('param', Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    tbValidator('param', Type.Object({ app_name: Type.String(), volume_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
