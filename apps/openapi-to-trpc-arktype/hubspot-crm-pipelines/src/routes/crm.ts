import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponsePipelineNoPagingSchema,
  CollectionResponsePipelineStageNoPagingSchema,
  CollectionResponsePublicAuditInfoNoPagingSchema,
  PipelineSchema,
  PipelineStageInputSchema,
  PipelineStageSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmPipelines202609ObjectType: t.procedure
    .input(type({ objectType: 'string' }))
    .output(CollectionResponsePipelineNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelines202609ObjectType: t.procedure
    .input(
      type({
        objectType: 'string',
        displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The order for displaying this pipeline. If two pipelines have a matching `displayOrder`, they will be sorted alphabetically by label.',
        ),
        label: type('string').describe("A unique label used to organize pipelines in HubSpot's UI"),
        'pipelineId?': 'string',
        stages: type(PipelineStageInputSchema)
          .array()
          .describe('Pipeline stage inputs used to create the new or replacement pipeline.'),
      }),
    )
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineId: t.procedure
    .input(type({ objectType: 'string', pipelineId: 'string' }))
    .output(PipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelines202609ObjectTypePipelineId: t.procedure
    .input(
      type({
        objectType: 'string',
        pipelineId: 'string',
        'validateDealStageUsagesBeforeDelete?': 'boolean',
        'validateReferencesBeforeDelete?': 'boolean',
        displayOrder: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        label: 'string',
        stages: type(PipelineStageInputSchema).array(),
      }),
    )
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelines202609ObjectTypePipelineId: t.procedure
    .input(
      type({
        objectType: 'string',
        pipelineId: 'string',
        'validateDealStageUsagesBeforeDelete?': 'boolean',
        'validateReferencesBeforeDelete?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelines202609ObjectTypePipelineId: t.procedure
    .input(
      type({
        objectType: 'string',
        pipelineId: 'string',
        'validateDealStageUsagesBeforeDelete?': 'boolean',
        'validateReferencesBeforeDelete?': 'boolean',
        'archived?': type('boolean').describe(
          "Whether the pipeline is archived. This property should only be provided when restoring an archived pipeline. If it's provided in any other call, the request will fail and a `400 Bad Request` will be returned.",
        ),
        'displayOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'label?': 'string',
      }),
    )
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineIdAudit: t.procedure
    .input(type({ objectType: 'string', pipelineId: 'string' }))
    .output(CollectionResponsePublicAuditInfoNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineIdStages: t.procedure
    .input(type({ objectType: 'string', pipelineId: 'string' }))
    .output(CollectionResponsePipelineStageNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelines202609ObjectTypePipelineIdStages: t.procedure
    .input(
      type({
        objectType: 'string',
        pipelineId: 'string',
        displayOrder: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        label: 'string',
        metadata: type({ '[string]': 'string' }).describe(
          'A JSON object containing properties that are not present on all object pipelines.\n\nFor `deals` pipelines, the `probability` field is required (`{ "probability": 0.5 }`), and represents the likelihood a deal will close. Possible values are between 0.0 and 1.0 in increments of 0.1.\n\nFor `tickets` pipelines, the `ticketState` field is optional (`{ "ticketState": "OPEN" }`), and represents whether the ticket remains open or has been closed by a member of your Support team. Possible values are `OPEN` or `CLOSED`.',
        ),
        'stageId?': 'string',
      }),
    )
    .output(PipelineStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineIdStagesStageId: t.procedure
    .input(type({ objectType: 'string', pipelineId: 'string', stageId: 'string' }))
    .output(PipelineStageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelines202609ObjectTypePipelineIdStagesStageId: t.procedure
    .input(
      type({
        objectType: 'string',
        pipelineId: 'string',
        stageId: 'string',
        displayOrder: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        label: 'string',
        metadata: type({ '[string]': 'string' }),
      }),
    )
    .output(PipelineStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelines202609ObjectTypePipelineIdStagesStageId: t.procedure
    .input(type({ objectType: 'string', pipelineId: 'string', stageId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelines202609ObjectTypePipelineIdStagesStageId: t.procedure
    .input(
      type({
        objectType: 'string',
        pipelineId: 'string',
        stageId: 'string',
        'archived?': type('boolean').describe('Whether the pipeline is archived.'),
        'displayOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'label?': type('string').describe(
          "A label used to organize pipeline stages in HubSpot's UI. Each pipeline stage's label must be unique within that pipeline.",
        ),
        metadata: type({ '[string]': 'string' }),
      }),
    )
    .output(PipelineStageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAudit: t.procedure
    .input(type({ objectType: 'string', pipelineId: type('string').and(/.+/), stageId: 'string' }))
    .output(CollectionResponsePublicAuditInfoNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
