import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const configsHandler = new Hono()
  .get('/configs/list_worker_groups', (c) => { throw new Error('Not implemented') })
  .get('/configs/get/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/configs/update/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/configs/update/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/configs/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/configs/list_autoscaling_events/:worker_group',
    tbValidator('param', Type.Object({ worker_group: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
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
        per_page: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/autoscaling_diagnostics/:worker_group',
    tbValidator('param', Type.Object({ worker_group: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_decisions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/autoscaling_recording/:worker_group',
    tbValidator('param', Type.Object({ worker_group: Type.String() })),
    tbValidator('json', Type.Object({ record: Type.Boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/test_autoscaling/:worker_group',
    tbValidator('param', Type.Object({ worker_group: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        desired_workers: Type.Integer({ minimum: 0 }),
        integration: Type.Object(
          {
            type: Type.Union([
              Type.Literal('script'),
              Type.Literal('kubernetes'),
              Type.Literal('dryrun'),
            ]),
            path: Type.Optional(Type.String()),
            tag: Type.Optional(Type.String()),
          },
          { description: "The integration to run, as in the worker group's autoscaling config" },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/configs/native_kubernetes_autoscaling_healthcheck', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_available_python_versions', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_workspace_dependencies', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_dedicated_with_deps', (c) => { throw new Error('Not implemented') })
