import { Elysia } from 'elysia'
import {
  ARNSchema,
  AgentInfoSchema,
  AgentResourceIdSchema,
  ChannelSchema,
  ContactSchema,
  ContactIdSchema,
  ContactInitiationMethodSchema,
  DescribeContactResponseSchema,
  DescriptionSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  NameSchema,
  QueueIdSchema,
  QueueInfoSchema,
  ReferenceSchema,
  ReferenceTypeSchema,
  ReferenceValueSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  Timestamp2Schema,
  UpdateContactResponseSchema,
  WisdomInfoSchema,
} from '../../components/schemas'
import { ContactsModel } from './model'

export const contacts = new Elysia()
  .model({
    ARN: ARNSchema,
    AgentInfo: AgentInfoSchema,
    AgentResourceId: AgentResourceIdSchema,
    Channel: ChannelSchema,
    Contact: ContactSchema,
    ContactId: ContactIdSchema,
    ContactInitiationMethod: ContactInitiationMethodSchema,
    DescribeContactResponse: DescribeContactResponseSchema,
    Description: DescriptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Name: NameSchema,
    QueueId: QueueIdSchema,
    QueueInfo: QueueInfoSchema,
    Reference: ReferenceSchema,
    ReferenceType: ReferenceTypeSchema,
    ReferenceValue: ReferenceValueSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp2: Timestamp2Schema,
    UpdateContactResponse: UpdateContactResponseSchema,
    WisdomInfo: WisdomInfoSchema,
  })
  .get('/contacts/:InstanceId/:ContactId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.DescribeContactParams,
    headers: ContactsModel.DescribeContactHeaders,
    response: {
      200: 'DescribeContactResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified contact. </p> <important> <p>Contact information remains available in Amazon Connect for 24 months, and then it is deleted.</p> <p>Only data from November 12, 2021, and later is returned by this API.</p> </important>',
      operationId: 'DescribeContact',
    },
  })
  .post('/contacts/:InstanceId/:ContactId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContactsModel.UpdateContactParams,
    headers: ContactsModel.UpdateContactHeaders,
    body: ContactsModel.UpdateContactBody,
    response: {
      200: 'UpdateContactResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Adds or updates user-defined contact information associated with the specified contact. At least one field to be updated must be present in the request.</p> <important> <p>You can add or update user-defined contact information for both ongoing and completed contacts.</p> </important>',
      operationId: 'UpdateContact',
    },
  })
