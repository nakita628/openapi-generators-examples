import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ForbiddenExceptionSchema,
  ImagePackageSchema,
  ImagePackageListSchema,
  InvalidPaginationTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListImagePackagesResponseSchema,
  NonEmptyStringSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { ListimagepackagesModel } from './model'

export const listimagepackages = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ImagePackage: ImagePackageSchema,
    ImagePackageList: ImagePackageListSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListImagePackagesResponse: ListImagePackagesResponseSchema,
    NonEmptyString: NonEmptyStringSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/ListImagePackages', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListimagepackagesModel.ListImagePackagesQuery,
    headers: ListimagepackagesModel.ListImagePackagesHeaders,
    body: ListimagepackagesModel.ListImagePackagesBody,
    response: {
      200: 'ListImagePackagesResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'InvalidPaginationTokenException',
      485: 'ResourceNotFoundException',
      486: 'ForbiddenException',
      487: 'CallRateLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'List the Packages that are associated with an Image Build Version, as determined by Amazon Web Services Systems Manager Inventory at build time.',
      operationId: 'ListImagePackages',
    },
  })
