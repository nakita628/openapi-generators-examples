import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllocationListStubSchema,
  DeploymentSchema,
  EvalOptionsSchema,
  EvaluationSchema,
  JobDeregisterResponseSchema,
  JobDispatchResponseSchema,
  JobPlanResponseSchema,
  JobRegisterResponseSchema,
  JobScaleStatusResponseSchema,
  JobSchema,
  JobStabilityResponseSchema,
  JobSummarySchema,
  JobVersionsResponseSchema,
  PeriodicForceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const jobRouter = t.router({
  getJobJobName: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        jobName: 'string',
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobName: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        jobName: 'string',
        'EnforceIndex?': 'boolean',
        'EvalPriority?': 'number.integer',
        'Job?': JobSchema,
        'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Namespace?': 'string',
        'PolicyOverride?': 'boolean',
        'PreserveCounts?': 'boolean',
        'Region?': 'string',
        'SecretID?': 'string',
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobJobName: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        jobName: 'string',
        'purge?': 'boolean',
        'global?': 'boolean',
      }),
    )
    .output(JobDeregisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameAllocations: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        jobName: 'string',
        'all?': 'boolean',
      }),
    )
    .output(type(AllocationListStubSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameDeployment: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        jobName: 'string',
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameDeployments: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        jobName: 'string',
        'all?': 'number.integer',
      }),
    )
    .output(type(DeploymentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameDispatch: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        jobName: 'string',
        'JobID?': 'string',
        'Meta?': type({ '[string]': 'string' }),
        'Payload?': 'string',
      }),
    )
    .output(JobDispatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameEvaluate: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        jobName: 'string',
        'EvalOptions?': EvalOptionsSchema,
        'JobID?': 'string',
        'Namespace?': 'string',
        'Region?': 'string',
        'SecretID?': 'string',
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameEvaluations: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        jobName: 'string',
      }),
    )
    .output(type(EvaluationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNamePeriodicForce: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        jobName: 'string',
      }),
    )
    .output(PeriodicForceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNamePlan: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        jobName: 'string',
        'Diff?': 'boolean',
        'Job?': JobSchema,
        'Namespace?': 'string',
        'PolicyOverride?': 'boolean',
        'Region?': 'string',
        'SecretID?': 'string',
      }),
    )
    .output(JobPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameRevert: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        jobName: 'string',
        'ConsulToken?': 'string',
        'EnforcePriorVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'JobID?': 'string',
        'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Namespace?': 'string',
        'Region?': 'string',
        'SecretID?': 'string',
        'VaultToken?': 'string',
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameScale: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        jobName: 'string',
      }),
    )
    .output(JobScaleStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameScale: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        jobName: 'string',
        'Count?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Error?': 'boolean',
        'Message?': 'string',
        'Meta?': type({ '[string]': 'unknown' }),
        'Namespace?': 'string',
        'PolicyOverride?': 'boolean',
        'Region?': 'string',
        'SecretID?': 'string',
        'Target?': type({ '[string]': 'string' }),
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobJobNameStable: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        jobName: 'string',
        'JobID?': 'string',
        'JobVersion?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Namespace?': 'string',
        'Region?': 'string',
        'SecretID?': 'string',
        'Stable?': 'boolean',
      }),
    )
    .output(JobStabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameSummary: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        jobName: 'string',
      }),
    )
    .output(JobSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobJobNameVersions: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        jobName: 'string',
        'diffs?': 'boolean',
      }),
    )
    .output(JobVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
