import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .get('/apps', sValidator('query', z.object({ org_slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/apps', sValidator('json', CreateAppRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/apps/:app_name', sValidator('param', z.object({ app_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/apps/:app_name', sValidator('param', z.object({ app_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/apps/:app_name/machines',
    sValidator('param', z.object({ app_name: z.string() })),
    sValidator(
      'query',
      z.object({
        include_deleted: z.stringbool().exactOptional(),
        region: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines',
    sValidator('param', z.object({ app_name: z.string() })),
    sValidator('json', CreateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    sValidator('json', UpdateMachineRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/cordon',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    sValidator('json', MachineExecRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    sValidator('json', CreateLeaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/lease',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    sValidator(
      'param',
      z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    sValidator(
      'param',
      z.object({ app_name: z.string(), machine_id: z.string(), key: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    sValidator(
      'query',
      z.object({ sort_by: z.string().exactOptional(), order: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/restart',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    sValidator('query', z.object({ timeout: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/signal',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    sValidator('json', SignalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/start',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/stop',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    sValidator('json', StopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/machines/:machine_id/uncordon',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/machines/:machine_id/wait',
    sValidator('param', z.object({ app_name: z.string(), machine_id: z.string() })),
    sValidator(
      'query',
      z.object({
        instance_id: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        state: z.enum(['started', 'stopped', 'destroyed']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes',
    sValidator('param', z.object({ app_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes',
    sValidator('param', z.object({ app_name: z.string() })),
    sValidator('json', CreateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id',
    sValidator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id',
    sValidator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
    sValidator('json', UpdateVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:app_name/volumes/:volume_id',
    sValidator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apps/:app_name/volumes/:volume_id/extend',
    sValidator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
    sValidator('json', ExtendVolumeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    sValidator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    sValidator('param', z.object({ app_name: z.string(), volume_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
