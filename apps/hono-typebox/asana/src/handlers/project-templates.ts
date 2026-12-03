import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ProjectTemplateInstantiateProjectRequestSchema } from '../components'

export const projectTemplatesHandler = new Hono()
  .get(
    '/project_templates/:project_template_gid',
    tbValidator('param', Type.Object({ project_template_gid: Type.String() })),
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
              Type.Literal('color'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('name'),
              Type.Literal('owner'),
              Type.Literal('public'),
              Type.Literal('requested_dates'),
              Type.Literal('requested_dates.description'),
              Type.Literal('requested_dates.name'),
              Type.Literal('requested_roles'),
              Type.Literal('requested_roles.name'),
              Type.Literal('team'),
              Type.Literal('team.name'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project_templates/:project_template_gid',
    tbValidator('param', Type.Object({ project_template_gid: Type.String() })),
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
  .get(
    '/project_templates',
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
        workspace: Type.Optional(Type.String()),
        team: Type.Optional(Type.String()),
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
        opt_fields: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('color'),
              Type.Literal('description'),
              Type.Literal('html_description'),
              Type.Literal('name'),
              Type.Literal('offset'),
              Type.Literal('owner'),
              Type.Literal('path'),
              Type.Literal('public'),
              Type.Literal('requested_dates'),
              Type.Literal('requested_dates.description'),
              Type.Literal('requested_dates.name'),
              Type.Literal('requested_roles'),
              Type.Literal('requested_roles.name'),
              Type.Literal('team'),
              Type.Literal('team.name'),
              Type.Literal('uri'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/project_templates/:project_template_gid/instantiateProject',
    tbValidator('param', Type.Object({ project_template_gid: Type.String() })),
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
      Type.Object({ data: Type.Optional(ProjectTemplateInstantiateProjectRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
