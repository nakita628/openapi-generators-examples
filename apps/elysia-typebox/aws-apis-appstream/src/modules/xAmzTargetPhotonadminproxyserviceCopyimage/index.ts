import { Elysia } from 'elysia'
import {
  CopyImageRequestSchema,
  CopyImageResponseSchema,
  DescriptionSchema,
  IncompatibleImageExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  RegionNameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceCopyimageModel } from './model'

export const xAmzTargetPhotonadminproxyserviceCopyimage = new Elysia()
  .model({
    CopyImageRequest: CopyImageRequestSchema,
    CopyImageResponse: CopyImageResponseSchema,
    Description: DescriptionSchema,
    IncompatibleImageException: IncompatibleImageExceptionSchema,
    InvalidAccountStatusException: InvalidAccountStatusExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    RegionName: RegionNameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotAvailableException: ResourceNotAvailableExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.CopyImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceCopyimageModel.CopyImageHeaders,
    body: 'CopyImageRequest',
    response: {
      200: 'CopyImageResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'ResourceNotFoundException',
      482: 'ResourceNotAvailableException',
      483: 'LimitExceededException',
      484: 'InvalidAccountStatusException',
      485: 'IncompatibleImageException',
    },
    detail: {
      tags: [],
      description:
        'Copies the image within the same region or to a new region within the same AWS account. Note that any tags you added to the image will not be copied.',
      operationId: 'CopyImage',
    },
  })
