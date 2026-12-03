import { Elysia } from 'elysia'
import {
  CertSchema,
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  ClusterIdSchema,
  ClusterStateSchema,
  InitializeClusterRequestSchema,
  InitializeClusterResponseSchema,
  StateMessageSchema,
} from '../../components/schemas'
import { XAmzTargetBaldrapiserviceInitializeclusterModel } from './model'

export const xAmzTargetBaldrapiserviceInitializecluster = new Elysia()
  .model({
    Cert: CertSchema,
    CloudHsmAccessDeniedException: CloudHsmAccessDeniedExceptionSchema,
    CloudHsmInternalFailureException: CloudHsmInternalFailureExceptionSchema,
    CloudHsmInvalidRequestException: CloudHsmInvalidRequestExceptionSchema,
    CloudHsmResourceNotFoundException: CloudHsmResourceNotFoundExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    ClusterId: ClusterIdSchema,
    ClusterState: ClusterStateSchema,
    InitializeClusterRequest: InitializeClusterRequestSchema,
    InitializeClusterResponse: InitializeClusterResponseSchema,
    StateMessage: StateMessageSchema,
  })
  .post('/#X-Amz-Target=BaldrApiService.InitializeCluster', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetBaldrapiserviceInitializeclusterModel.InitializeClusterHeaders,
    body: 'InitializeClusterRequest',
    response: {
      200: 'InitializeClusterResponse',
      480: 'CloudHsmAccessDeniedException',
      481: 'CloudHsmInternalFailureException',
      482: 'CloudHsmInvalidRequestException',
      483: 'CloudHsmResourceNotFoundException',
      484: 'CloudHsmServiceException',
    },
    detail: {
      tags: [],
      description:
        "Claims an AWS CloudHSM cluster by submitting the cluster certificate issued by your issuing certificate authority (CA) and the CA's root certificate. Before you can claim a cluster, you must sign the cluster's certificate signing request (CSR) with your issuing CA. To get the cluster's CSR, use <a>DescribeClusters</a>.",
      operationId: 'InitializeCluster',
    },
  })
