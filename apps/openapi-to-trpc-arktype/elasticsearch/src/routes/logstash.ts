import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LogstashTypesPipelineMetadataSchema,
  LogstashTypesPipelineSchema,
  LogstashTypesPipelineSettingsSchema,
  TypesDateTimeSchema,
  TypesIdSchema,
  TypesIdsSchema,
} from '../components'

const t = initTRPC.create()

export const logstashRouter = t.router({
  getLogstashPipelineId: t.procedure
    .input(type({ id: TypesIdsSchema }))
    .output(type({ '[string]': LogstashTypesPipelineSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogstashPipelineId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        description: type('string').describe(
          'A description of the pipeline.\nThis description is not used by Elasticsearch or Logstash.',
        ),
        last_modified: TypesDateTimeSchema.describe(
          "The date the pipeline was last updated.\nIt must be in the `yyyy-MM-dd'T'HH:mm:ss.SSSZZ` strict_date_time format.",
        ),
        pipeline: type('string').describe('The configuration for the pipeline.'),
        pipeline_metadata: LogstashTypesPipelineMetadataSchema.describe(
          'Optional metadata about the pipeline, which can have any contents.\nThis metadata is not generated or used by Elasticsearch or Logstash.',
        ),
        pipeline_settings: LogstashTypesPipelineSettingsSchema.describe(
          'Settings for the pipeline.\nIt supports only flat keys in dot notation.',
        ),
        username: type('string').describe('The user who last updated the pipeline.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogstashPipelineId: t.procedure.input(type({ id: TypesIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogstashPipeline: t.procedure
    .output(type({ '[string]': LogstashTypesPipelineSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
