import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProjectModelPostSchema } from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProjects: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectModelPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          default_document_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'This format is chosen as fallback' }),
          ),
          default_format: Schema.optionalKey(
            Schema.String.annotate({ description: 'This format is chosen as fallback' }),
          ),
          formats: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ description: 'format IDs' })).check(
              Schema.isMinLength(1),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          split_into_sections: Schema.optionalKey(Schema.Boolean),
          sub_page_splitting: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
