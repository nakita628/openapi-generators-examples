import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DetachCertificateFromDistributionRequestSchema,
  DetachCertificateFromDistributionResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationFailureExceptionSchema,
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
import { XAmzTargetLightsail20161128DetachcertificatefromdistributionModel } from './model'

export const xAmzTargetLightsail20161128Detachcertificatefromdistribution = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DetachCertificateFromDistributionRequest: DetachCertificateFromDistributionRequestSchema,
    DetachCertificateFromDistributionResult: DetachCertificateFromDistributionResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationFailureException: OperationFailureExceptionSchema,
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
  .post(
    '/#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128DetachcertificatefromdistributionModel.DetachCertificateFromDistributionHeaders,
      body: 'DetachCertificateFromDistributionRequest',
      response: {
        200: 'DetachCertificateFromDistributionResult',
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
          '<p>Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After the certificate is detached, your distribution stops accepting traffic for all of the domains that are associated with the certificate.</p>',
        operationId: 'DetachCertificateFromDistribution',
      },
    },
  )
