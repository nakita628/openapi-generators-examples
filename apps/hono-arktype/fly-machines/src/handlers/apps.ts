import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/apps', sValidator('query', type({ org_slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/apps', sValidator('json', CreateAppRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/apps/:app_name', sValidator('param', type({ app_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/apps/:app_name', sValidator('param', type({ app_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/apps/:app_name/machines',
    sValidator('param', type({ app_name: 'string' })),
    sValidator(
      'query',
      type({
        'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'region?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines',
    sValidator('param', type({ app_name: 'string' })),
    sValidator('json', CreateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    sValidator('json', UpdateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/cordon',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    sValidator('json', MachineExecRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    sValidator('json', CreateLeaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    sValidator('param', type({ app_name: 'string', machine_id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    sValidator('param', type({ app_name: 'string', machine_id: 'string', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    sValidator('query', type({ 'sort_by?': 'string', 'order?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/restart',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    sValidator('query', type({ 'timeout?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/signal',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    sValidator('json', SignalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/start',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/stop',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    sValidator('json', StopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/uncordon',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/wait',
    sValidator('param', type({ app_name: 'string', machine_id: 'string' })),
    sValidator(
      'query',
      type({
        'instance_id?': 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': "'started' | 'stopped' | 'destroyed'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apps/:app_name/volumes', sValidator('param', type({ app_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apps/:app_name/volumes',
    sValidator('param', type({ app_name: 'string' })),
    sValidator('json', CreateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id',
    sValidator('param', type({ app_name: 'string', volume_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id',
    sValidator('param', type({ app_name: 'string', volume_id: 'string' })),
    sValidator('json', UpdateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/volumes/:volume_id',
    sValidator('param', type({ app_name: 'string', volume_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apps/:app_name/volumes/:volume_id/extend',
    sValidator('param', type({ app_name: 'string', volume_id: 'string' })),
    sValidator('json', ExtendVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    sValidator('param', type({ app_name: 'string', volume_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    sValidator('param', type({ app_name: 'string', volume_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
