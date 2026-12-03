import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  ContactFlowSchema,
  ContactFlowContentSchema,
  ContactFlowDescriptionSchema,
  ContactFlowIdSchema,
  ContactFlowNameSchema,
  ContactFlowNotPublishedExceptionSchema,
  ContactFlowStateSchema,
  ContactFlowTypeSchema,
  CreateContactFlowResponseSchema,
  DeleteContactFlowResponseSchema,
  DescribeContactFlowResponseSchema,
  DuplicateResourceExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidContactFlowExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UpdateContactFlowContentResponseSchema,
  UpdateContactFlowMetadataResponseSchema,
  UpdateContactFlowNameResponseSchema,
} from '../../components/schemas'
import { ContactFlowsModel } from './model'

export const contactFlows = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContactFlow: ContactFlowSchema,
    ContactFlowContent: ContactFlowContentSchema,
    ContactFlowDescription: ContactFlowDescriptionSchema,
    ContactFlowId: ContactFlowIdSchema,
    ContactFlowName: ContactFlowNameSchema,
    ContactFlowNotPublishedException: ContactFlowNotPublishedExceptionSchema,
    ContactFlowState: ContactFlowStateSchema,
    ContactFlowType: ContactFlowTypeSchema,
    CreateContactFlowResponse: CreateContactFlowResponseSchema,
    DeleteContactFlowResponse: DeleteContactFlowResponseSchema,
    DescribeContactFlowResponse: DescribeContactFlowResponseSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidContactFlowException: InvalidContactFlowExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateContactFlowContentResponse: UpdateContactFlowContentResponseSchema,
    UpdateContactFlowMetadataResponse: UpdateContactFlowMetadataResponseSchema,
    UpdateContactFlowNameResponse: UpdateContactFlowNameResponseSchema,
  })
  .put('/contact-flows/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactFlowsModel.CreateContactFlowParams,
    headers: ContactFlowsModel.CreateContactFlowHeaders,
    body: ContactFlowsModel.CreateContactFlowBody,
    response: {
      200: 'CreateContactFlowResponse',
      480: 'InvalidRequestException',
      481: 'InvalidContactFlowException',
      482: 'InvalidParameterException',
      483: 'DuplicateResourceException',
      484: 'LimitExceededException',
      485: 'ResourceNotFoundException',
      486: 'ThrottlingException',
      487: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a flow for the specified Amazon Connect instance.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
      operationId: 'CreateContactFlow',
    },
  })
  .get('/contact-flows/:InstanceId/:ContactFlowId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactFlowsModel.DescribeContactFlowParams,
    headers: ContactFlowsModel.DescribeContactFlowHeaders,
    response: {
      200: 'DescribeContactFlowResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ContactFlowNotPublishedException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
      operationId: 'DescribeContactFlow',
    },
  })
  .delete('/contact-flows/:InstanceId/:ContactFlowId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactFlowsModel.DeleteContactFlowParams,
    headers: ContactFlowsModel.DeleteContactFlowHeaders,
    response: {
      200: 'DeleteContactFlowResponse',
      480: 'AccessDeniedException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'InternalServiceException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Deletes a flow for the specified Amazon Connect instance.',
      operationId: 'DeleteContactFlow',
    },
  })
  .post('/contact-flows/:InstanceId/:ContactFlowId/content', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactFlowsModel.UpdateContactFlowContentParams,
    headers: ContactFlowsModel.UpdateContactFlowContentHeaders,
    body: ContactFlowsModel.UpdateContactFlowContentBody,
    response: {
      200: 'UpdateContactFlowContentResponse',
      480: 'InvalidRequestException',
      481: 'InvalidContactFlowException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
      operationId: 'UpdateContactFlowContent',
    },
  })
  .post('/contact-flows/:InstanceId/:ContactFlowId/metadata', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactFlowsModel.UpdateContactFlowMetadataParams,
    headers: ContactFlowsModel.UpdateContactFlowMetadataHeaders,
    body: ContactFlowsModel.UpdateContactFlowMetadataBody,
    response: {
      200: 'UpdateContactFlowMetadataResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'DuplicateResourceException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Updates metadata about specified flow.',
      operationId: 'UpdateContactFlowMetadata',
    },
  })
  .post('/contact-flows/:InstanceId/:ContactFlowId/name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactFlowsModel.UpdateContactFlowNameParams,
    headers: ContactFlowsModel.UpdateContactFlowNameHeaders,
    body: ContactFlowsModel.UpdateContactFlowNameBody,
    response: {
      200: 'UpdateContactFlowNameResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'DuplicateResourceException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>The name of the flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
      operationId: 'UpdateContactFlowName',
    },
  })
