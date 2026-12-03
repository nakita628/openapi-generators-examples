import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllocationListStubSchema,
  DeploymentSchema,
  DeploymentUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const deploymentRouter = t.router({
  getDeploymentDeploymentID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        deploymentID: 'string',
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentAllocationHealthDeploymentID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        deploymentID: 'string',
        'DeploymentID?': 'string',
        'HealthyAllocationIDs?': 'string[]',
        'Namespace?': 'string',
        'Region?': 'string',
        'SecretID?': 'string',
        'UnhealthyAllocationIDs?': 'string[]',
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentAllocationsDeploymentID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        deploymentID: 'string',
      }),
    )
    .output(type(AllocationListStubSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentFailDeploymentID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        deploymentID: 'string',
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentPauseDeploymentID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        deploymentID: 'string',
        'DeploymentID?': 'string',
        'Namespace?': 'string',
        'Pause?': 'boolean',
        'Region?': 'string',
        'SecretID?': 'string',
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentPromoteDeploymentID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        deploymentID: 'string',
        'All?': 'boolean',
        'DeploymentID?': 'string',
        'Groups?': 'string[]',
        'Namespace?': 'string',
        'Region?': 'string',
        'SecretID?': 'string',
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentUnblockDeploymentID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        deploymentID: 'string',
        'DeploymentID?': 'string',
        'Namespace?': 'string',
        'Region?': 'string',
        'SecretID?': 'string',
      }),
    )
    .output(DeploymentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
