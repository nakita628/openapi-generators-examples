import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const configsHandler = new Hono()
  .get('/configs/list_worker_groups', (c) => { throw new Error('Not implemented') })
  .get('/configs/get/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/configs/update/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/configs/update/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/configs/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/configs/list_autoscaling_events/:worker_group',
    sValidator('param', z.object({ worker_group: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/autoscaling_diagnostics/:worker_group',
    sValidator('param', z.object({ worker_group: z.string() })),
    sValidator('query', z.object({ include_decisions: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/autoscaling_recording/:worker_group',
    sValidator('param', z.object({ worker_group: z.string() })),
    sValidator('json', z.object({ record: z.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/test_autoscaling/:worker_group',
    sValidator('param', z.object({ worker_group: z.string() })),
    sValidator(
      'json',
      z.object({
        desired_workers: z.int().min(0),
        integration: z
          .object({
            type: z.enum(['script', 'kubernetes', 'dryrun']),
            path: z.string().exactOptional(),
            tag: z.string().exactOptional(),
          })
          .meta({
            description: "The integration to run, as in the worker group's autoscaling config",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/configs/native_kubernetes_autoscaling_healthcheck', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_available_python_versions', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_workspace_dependencies', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_dedicated_with_deps', (c) => { throw new Error('Not implemented') })
