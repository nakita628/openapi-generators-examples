import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  JobCompactSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectTemplatesRouter = t.router({
  getProjectTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          workspace: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(ProjectTemplateCompactSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectTemplatesProjectTemplateGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_template_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectTemplateResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectTemplatesProjectTemplateGidInstantiateProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_template_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          data: Schema.optionalKey(ProjectTemplateInstantiateProjectRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
