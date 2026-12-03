import { Elysia } from 'elysia'
import {
  CancelClusterRequestSchema,
  CancelClusterResultSchema,
  ClusterIdSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  KMSRequestFailedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceCancelclusterModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceCancelcluster = new Elysia()
  .model({
    CancelClusterRequest: CancelClusterRequestSchema,
    CancelClusterResult: CancelClusterResultSchema,
    ClusterId: ClusterIdSchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    KMSRequestFailedException: KMSRequestFailedExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsiesnowballjobmanagementserviceCancelclusterModel.CancelClusterHeaders,
      body: 'CancelClusterRequest',
      response: {
        200: 'CancelClusterResult',
        480: 'KMSRequestFailedException',
        481: 'InvalidJobStateException',
        482: 'InvalidResourceException',
      },
      detail: {
        tags: [],
        description:
          "Cancels a cluster job. You can only cancel a cluster job while it's in the <code>AwaitingQuorum</code> status. You'll have at least an hour after creating a cluster job to cancel it.",
        operationId: 'CancelCluster',
      },
    },
  )
