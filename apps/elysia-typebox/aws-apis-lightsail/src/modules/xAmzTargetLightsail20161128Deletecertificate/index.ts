import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CertificateNameSchema,
  DeleteCertificateRequestSchema,
  DeleteCertificateResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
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
import { XAmzTargetLightsail20161128DeletecertificateModel } from './model'

export const xAmzTargetLightsail20161128Deletecertificate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CertificateName: CertificateNameSchema,
    DeleteCertificateRequest: DeleteCertificateRequestSchema,
    DeleteCertificateResult: DeleteCertificateResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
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
  .post('/#X-Amz-Target=Lightsail_20161128.DeleteCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DeletecertificateModel.DeleteCertificateHeaders,
    body: 'DeleteCertificateRequest',
    response: {
      200: 'DeleteCertificateResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'NotFoundException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an SSL/TLS certificate for your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>Certificates that are currently attached to a distribution cannot be deleted. Use the <code>DetachCertificateFromDistribution</code> action to detach a certificate from a distribution.</p>',
      operationId: 'DeleteCertificate',
    },
  })
