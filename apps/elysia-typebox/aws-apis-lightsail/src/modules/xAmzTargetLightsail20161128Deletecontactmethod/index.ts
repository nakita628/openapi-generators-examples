import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContactProtocolSchema,
  DeleteContactMethodRequestSchema,
  DeleteContactMethodResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationFailureExceptionSchema,
  OperationListSchema,
  OperationStatusSchema,
  OperationTypeSchema,
  RegionNameSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128DeletecontactmethodModel } from './model'

export const xAmzTargetLightsail20161128Deletecontactmethod = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContactProtocol: ContactProtocolSchema,
    DeleteContactMethodRequest: DeleteContactMethodRequestSchema,
    DeleteContactMethodResult: DeleteContactMethodResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    OperationList: OperationListSchema,
    OperationStatus: OperationStatusSchema,
    OperationType: OperationTypeSchema,
    RegionName: RegionNameSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.DeleteContactMethod', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DeletecontactmethodModel.DeleteContactMethodHeaders,
    body: 'DeleteContactMethodRequest',
    response: {
      200: 'DeleteContactMethodResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'OperationFailureException',
      483: 'UnauthenticatedException',
      484: 'AccessDeniedException',
      485: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
      operationId: 'DeleteContactMethod',
    },
  })
