import { Elysia } from 'elysia'
import {
  ArnSchema,
  GetNamespaceDeletionStatusRequestSchema,
  GetNamespaceDeletionStatusResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  NamespaceDeletionStatusSchema,
  NamespaceDeletionStatusErrorCodesSchema,
  NamespaceNameSchema,
  StringSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceGetnamespacedeletionstatusModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceGetnamespacedeletionstatus = new Elysia()
  .model({
    Arn: ArnSchema,
    GetNamespaceDeletionStatusRequest: GetNamespaceDeletionStatusRequestSchema,
    GetNamespaceDeletionStatusResponse: GetNamespaceDeletionStatusResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NamespaceDeletionStatus: NamespaceDeletionStatusSchema,
    NamespaceDeletionStatusErrorCodes: NamespaceDeletionStatusErrorCodesSchema,
    NamespaceName: NamespaceNameSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceGetnamespacedeletionstatusModel.GetNamespaceDeletionStatusHeaders,
      body: 'GetNamespaceDeletionStatusRequest',
      response: {
        200: 'GetNamespaceDeletionStatusResponse',
        480: 'InvalidRequestException',
        481: 'InternalFailureException',
        482: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description: 'Gets the status of a namespace deletion task.',
        operationId: 'GetNamespaceDeletionStatus',
      },
    },
  )
