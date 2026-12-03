import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/apps', sValidator('query', v.object({ org_slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/apps', sValidator('json', CreateAppRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/apps/:app_name', sValidator('param', v.object({ app_name: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/apps/:app_name', sValidator('param', v.object({ app_name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/apps/:app_name/machines',
    sValidator('param', v.object({ app_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          region: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines',
    sValidator('param', v.object({ app_name: v.string() })),
    sValidator('json', CreateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    sValidator('json', UpdateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/cordon',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    sValidator('json', MachineExecRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    sValidator('json', CreateLeaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    sValidator(
      'param',
      v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    sValidator(
      'param',
      v.object({ app_name: v.string(), machine_id: v.string(), key: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    sValidator('query', v.partial(v.object({ sort_by: v.string(), order: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/restart',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    sValidator('query', v.partial(v.object({ timeout: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/signal',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    sValidator('json', SignalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/start',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/stop',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    sValidator('json', StopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/uncordon',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/wait',
    sValidator('param', v.object({ app_name: v.string(), machine_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          instance_id: v.string(),
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          state: v.picklist(['started', 'stopped', 'destroyed']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes',
    sValidator('param', v.object({ app_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes',
    sValidator('param', v.object({ app_name: v.string() })),
    sValidator('json', CreateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id',
    sValidator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id',
    sValidator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
    sValidator('json', UpdateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/volumes/:volume_id',
    sValidator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apps/:app_name/volumes/:volume_id/extend',
    sValidator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
    sValidator('json', ExtendVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    sValidator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    sValidator('param', v.object({ app_name: v.string(), volume_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
