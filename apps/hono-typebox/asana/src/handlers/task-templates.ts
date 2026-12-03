import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TaskTemplateInstantiateTaskRequestSchema } from '../components'

export const taskTemplatesHandler = new Hono()
  .get(
    '/task_templates',
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(Type.String()),
        project: Type.Optional(Type.String()),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('created_by'),
              Type.Literal('name'),
              Type.Literal('offset'),
              Type.Literal('path'),
              Type.Literal('project'),
              Type.Literal('template'),
              Type.Literal('uri'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_templates/:task_template_gid',
    tbValidator('param', Type.Object({ task_template_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('created_by'),
              Type.Literal('name'),
              Type.Literal('project'),
              Type.Literal('template'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task_templates/:task_template_gid',
    tbValidator('param', Type.Object({ task_template_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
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
    '/task_templates/:task_template_gid/instantiateTask',
    tbValidator('param', Type.Object({ task_template_gid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        opt_pretty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('dates_rollup_progress'),
              Type.Literal('dates_rollup_progress.total_tasks'),
              Type.Literal('dates_rollup_progress.updated_tasks'),
              Type.Literal('new_graph_export'),
              Type.Literal('new_graph_export.completed_at'),
              Type.Literal('new_graph_export.created_at'),
              Type.Literal('new_graph_export.download_url'),
              Type.Literal('new_portfolio'),
              Type.Literal('new_portfolio.name'),
              Type.Literal('new_portfolio.resource_subtype'),
              Type.Literal('new_project'),
              Type.Literal('new_project.name'),
              Type.Literal('new_project.resource_subtype'),
              Type.Literal('new_project_template'),
              Type.Literal('new_project_template.name'),
              Type.Literal('new_resource_export'),
              Type.Literal('new_resource_export.completed_at'),
              Type.Literal('new_resource_export.created_at'),
              Type.Literal('new_resource_export.download_url'),
              Type.Literal('new_task'),
              Type.Literal('new_task.created_by'),
              Type.Literal('new_task.name'),
              Type.Literal('new_task.resource_subtype'),
              Type.Literal('resource_subtype'),
              Type.Literal('status'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ data: Type.Optional(TaskTemplateInstantiateTaskRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
