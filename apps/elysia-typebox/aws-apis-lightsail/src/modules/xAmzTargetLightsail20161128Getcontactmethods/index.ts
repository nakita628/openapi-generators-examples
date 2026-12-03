import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContactMethodSchema,
  ContactMethodStatusSchema,
  ContactMethodsListSchema,
  ContactProtocolSchema,
  ContactProtocolsListSchema,
  GetContactMethodsRequestSchema,
  GetContactMethodsResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  RegionNameSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetcontactmethodsModel } from './model'

export const xAmzTargetLightsail20161128Getcontactmethods = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContactMethod: ContactMethodSchema,
    ContactMethodStatus: ContactMethodStatusSchema,
    ContactMethodsList: ContactMethodsListSchema,
    ContactProtocol: ContactProtocolSchema,
    ContactProtocolsList: ContactProtocolsListSchema,
    GetContactMethodsRequest: GetContactMethodsRequestSchema,
    GetContactMethodsResult: GetContactMethodsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    RegionName: RegionNameSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetContactMethods', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetcontactmethodsModel.GetContactMethodsHeaders,
    body: 'GetContactMethodsRequest',
    response: {
      200: 'GetContactMethodsResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'OperationFailureException',
      484: 'AccessDeniedException',
      485: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the configured contact methods. Specify a protocol in your request to return information about a specific contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
      operationId: 'GetContactMethods',
    },
  })
