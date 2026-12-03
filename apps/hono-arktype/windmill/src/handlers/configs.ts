import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const configsHandler = new Hono()
  .get('/configs/list_worker_groups', (c) => { throw new Error('Not implemented') })
  .get('/configs/get/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/configs/update/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/configs/update/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/configs/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/configs/list_autoscaling_events/:worker_group',
    sValidator('param', type({ worker_group: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/autoscaling_diagnostics/:worker_group',
    sValidator('param', type({ worker_group: 'string' })),
    sValidator(
      'query',
      type({
        'include_decisions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/autoscaling_recording/:worker_group',
    sValidator('param', type({ worker_group: 'string' })),
    sValidator('json', type({ record: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/test_autoscaling/:worker_group',
    sValidator('param', type({ worker_group: 'string' })),
    sValidator(
      'json',
      type({
        desired_workers: 'number.integer >= 0',
        integration: type({
          type: "'script' | 'kubernetes' | 'dryrun'",
          'path?': 'string',
          'tag?': 'string',
        }).describe("The integration to run, as in the worker group's autoscaling config"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/configs/native_kubernetes_autoscaling_healthcheck', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_available_python_versions', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_workspace_dependencies', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_dedicated_with_deps', (c) => { throw new Error('Not implemented') })
