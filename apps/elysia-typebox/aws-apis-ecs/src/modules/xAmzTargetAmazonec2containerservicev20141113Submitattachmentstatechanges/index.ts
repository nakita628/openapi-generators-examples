import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AttachmentStateChangeSchema,
  AttachmentStateChangesSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  StringSchema,
  SubmitAttachmentStateChangesRequestSchema,
  SubmitAttachmentStateChangesResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113SubmitattachmentstatechangesModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Submitattachmentstatechanges = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AttachmentStateChange: AttachmentStateChangeSchema,
    AttachmentStateChanges: AttachmentStateChangesSchema,
    ClientException: ClientExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServerException: ServerExceptionSchema,
    String: StringSchema,
    SubmitAttachmentStateChangesRequest: SubmitAttachmentStateChangesRequestSchema,
    SubmitAttachmentStateChangesResponse: SubmitAttachmentStateChangesResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113SubmitattachmentstatechangesModel.SubmitAttachmentStateChangesHeaders,
      body: 'SubmitAttachmentStateChangesRequest',
      response: {
        200: 'SubmitAttachmentStateChangesResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'AccessDeniedException',
        483: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that an attachment changed states.</p>',
        operationId: 'SubmitAttachmentStateChanges',
      },
    },
  )
