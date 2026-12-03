import { Elysia } from 'elysia'
import {
  ArnSchema,
  DescribeNamespaceRequestSchema,
  DescribeNamespaceResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  NamespaceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceDescribenamespaceModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceDescribenamespace = new Elysia()
  .model({
    Arn: ArnSchema,
    DescribeNamespaceRequest: DescribeNamespaceRequestSchema,
    DescribeNamespaceResponse: DescribeNamespaceResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NamespaceName: NamespaceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceDescribenamespaceModel.DescribeNamespaceHeaders,
      body: 'DescribeNamespaceRequest',
      response: {
        200: 'DescribeNamespaceResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidRequestException',
        482: 'InternalFailureException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          "Gets the latest version of the user's namespace and the public version that it is tracking.",
        operationId: 'DescribeNamespace',
      },
    },
  )
