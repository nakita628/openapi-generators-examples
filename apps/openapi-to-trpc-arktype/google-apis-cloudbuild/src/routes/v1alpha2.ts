import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  ListWorkerPoolsResponseSchema,
  NetworkConfigSchema,
  WorkerConfigSchema,
  WorkerPoolSchema,
} from '../components'

const t = initTRPC.create()

export const v1alpha2Router = t.router({
  getV1alpha2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(WorkerPoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'createTime?': type('string').describe(
          'Output only. Time at which the request to create the `WorkerPool` was received.',
        ),
        'deleteTime?': type('string').describe(
          'Output only. Time at which the request to delete the `WorkerPool` was received.',
        ),
        'networkConfig?': NetworkConfigSchema.describe(
          'Network configuration for the `WorkerPool`.',
        ),
        'region?': type('string').describe(
          'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'RUNNING' | 'DELETING' | 'DELETED'",
        ).describe('Output only. WorkerPool state.'),
        'updateTime?': type('string').describe(
          'Output only. Time at which the request to update the `WorkerPool` was received.',
        ),
        'workerConfig?': WorkerConfigSchema.describe('Worker configuration for the `WorkerPool`.'),
      }),
    )
    .output(WorkerPoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha2NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha2ParentWorkerPools: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(ListWorkerPoolsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha2ParentWorkerPools: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'workerPoolId?': 'string',
        'createTime?': type('string').describe(
          'Output only. Time at which the request to create the `WorkerPool` was received.',
        ),
        'deleteTime?': type('string').describe(
          'Output only. Time at which the request to delete the `WorkerPool` was received.',
        ),
        'name?': type('string').describe(
          'Output only. The resource name of the `WorkerPool`. Format of the name is `projects/{project_id}/workerPools/{worker_pool_id}`, where the value of {worker_pool_id} is provided in the CreateWorkerPool request.',
        ),
        'networkConfig?': NetworkConfigSchema.describe(
          'Network configuration for the `WorkerPool`.',
        ),
        'region?': type('string').describe(
          'Required. Immutable. The region where the `WorkerPool` runs. Only "us-central1" is currently supported. Note that `region` cannot be changed once the `WorkerPool` is created.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'RUNNING' | 'DELETING' | 'DELETED'",
        ).describe('Output only. WorkerPool state.'),
        'updateTime?': type('string').describe(
          'Output only. Time at which the request to update the `WorkerPool` was received.',
        ),
        'workerConfig?': WorkerConfigSchema.describe('Worker configuration for the `WorkerPool`.'),
      }),
    )
    .output(WorkerPoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
