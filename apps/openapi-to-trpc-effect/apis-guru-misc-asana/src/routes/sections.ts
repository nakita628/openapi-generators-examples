import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmptyResponseSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  SectionTaskInsertRequestSchema,
  TaskCompactSchema,
} from '../components'

const t = initTRPC.create()

export const sectionsRouter = t.router({
  getSectionsSectionGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SectionResponseSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSectionsSectionGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          data: Schema.optionalKey(SectionRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(SectionResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSectionsSectionGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSectionsSectionGidAddTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          data: Schema.optionalKey(SectionTaskInsertRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsSectionGidTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
