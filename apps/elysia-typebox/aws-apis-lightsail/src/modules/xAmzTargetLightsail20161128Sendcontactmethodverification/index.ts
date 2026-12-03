import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContactMethodVerificationProtocolSchema,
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
  SendContactMethodVerificationRequestSchema,
  SendContactMethodVerificationResultSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128SendcontactmethodverificationModel } from './model'

export const xAmzTargetLightsail20161128Sendcontactmethodverification = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContactMethodVerificationProtocol: ContactMethodVerificationProtocolSchema,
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
    SendContactMethodVerificationRequest: SendContactMethodVerificationRequestSchema,
    SendContactMethodVerificationResult: SendContactMethodVerificationResultSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128SendcontactmethodverificationModel.SendContactMethodVerificationHeaders,
      body: 'SendContactMethodVerificationRequest',
      response: {
        200: 'SendContactMethodVerificationResult',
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
          '<p>Sends a verification request to an email contact method to ensure it\'s owned by the requester. SMS contact methods don\'t need to be verified.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p> <p>A verification request is sent to the contact method when you initially create it. Use this action to send another verification request if a previous verification request was deleted, or has expired.</p> <important> <p>Notifications are not sent to an email contact method until after it is verified, and confirmed as valid.</p> </important>',
        operationId: 'SendContactMethodVerification',
      },
    },
  )
