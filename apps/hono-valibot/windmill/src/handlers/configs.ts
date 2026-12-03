import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const configsHandler = new Hono()
  .get('/configs/list_worker_groups', (c) => { throw new Error('Not implemented') })
  .get('/configs/get/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/configs/update/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/configs/update/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/configs/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/configs/list_autoscaling_events/:worker_group',
    sValidator('param', v.object({ worker_group: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/autoscaling_diagnostics/:worker_group',
    sValidator('param', v.object({ worker_group: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_decisions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/autoscaling_recording/:worker_group',
    sValidator('param', v.object({ worker_group: v.string() })),
    sValidator('json', v.object({ record: v.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/test_autoscaling/:worker_group',
    sValidator('param', v.object({ worker_group: v.string() })),
    sValidator(
      'json',
      v.object({
        desired_workers: v.pipe(v.number(), v.integer(), v.minValue(0)),
        integration: v.pipe(
          v.object({
            type: v.picklist(['script', 'kubernetes', 'dryrun']),
            path: v.optional(v.string()),
            tag: v.optional(v.string()),
          }),
          v.description("The integration to run, as in the worker group's autoscaling config"),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/configs/native_kubernetes_autoscaling_healthcheck', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_available_python_versions', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_workspace_dependencies', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_dedicated_with_deps', (c) => { throw new Error('Not implemented') })
