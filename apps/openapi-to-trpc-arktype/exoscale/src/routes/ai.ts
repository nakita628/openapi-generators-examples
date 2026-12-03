import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAiApiKeyRequestSchema,
  CreateAiApiKeyResponseSchema,
  CreateDeploymentRequestSchema,
  CreateModelRequestSchema,
  GetAiApiKeyResponseSchema,
  GetDeploymentLogsResponseSchema,
  GetDeploymentResponseSchema,
  GetInferenceEngineHelpResponseSchema,
  GetModelResponseSchema,
  InferenceEngineVersionSchema,
  ListAiApiKeysResponseSchema,
  ListAiInstanceTypesResponseSchema,
  ListDeploymentsResponseSchema,
  ListModelsResponseSchema,
  OperationSchema,
  OrgConsumptionQuotaResponseSchema,
  RevealAiApiKeyResponseSchema,
  RevealDeploymentApiKeyResponseSchema,
  RotateAiApiKeyResponseSchema,
  UpdateAiApiKeyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const aiRouter = t.router({
  getAiHelpInferenceEngineParameters: t.procedure
    .input(type({ 'version?': 'string' }))
    .output(GetInferenceEngineHelpResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiModel: t.procedure.output(ListModelsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAiModel: t.procedure
    .input(CreateModelRequestSchema)
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiDeploymentIdScale: t.procedure
    .input(
      type({
        id: 'string.uuid',
        replicas: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Number of replicas (>=0)'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeployment: t.procedure
    .input(type({ 'visibility?': 'string' }))
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiDeployment: t.procedure
    .input(CreateDeploymentRequestSchema)
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiApiKeyId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GetAiApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiApiKeyId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAiApiKeyId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string')
          .and(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Human-readable name for the AI API key'),
        'scope?': type('string').describe(
          "Key scope: 'public' for all deployments, or a specific deployment UUID",
        ),
      }),
    )
    .output(UpdateAiApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiApiKeyIdRotate: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(RotateAiApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeploymentId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GetDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiDeploymentId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAiDeploymentId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'inference-engine-version?': InferenceEngineVersionSchema,
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Deployment name'),
        'inference-engine-parameters?': type('string[]').describe(
          'Optional extra inference engine server CLI args',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiInstanceType: t.procedure.output(ListAiInstanceTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAiModelId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GetModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiModelId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiApiKeyIdReveal: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(RevealAiApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiApiKey: t.procedure.output(ListAiApiKeysResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAiApiKey: t.procedure
    .input(CreateAiApiKeyRequestSchema)
    .output(CreateAiApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiQuota: t.procedure.output(OrgConsumptionQuotaResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAiDeploymentIdApiKey: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(RevealDeploymentApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiDeploymentIdLogs: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'stream?': 'boolean',
        'tail?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetDeploymentLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
