import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const jobsHandler = new Hono().get(
  '/jobs/:job_gid',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_gid: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        opt_pretty: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        opt_fields: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
