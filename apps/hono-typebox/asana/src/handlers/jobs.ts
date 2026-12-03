import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const jobsHandler = new Hono().get(
  '/jobs/:job_gid',
  tbValidator('param', Type.Object({ job_gid: Type.String() })),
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
  (c) => { throw new Error('Not implemented') },
)
