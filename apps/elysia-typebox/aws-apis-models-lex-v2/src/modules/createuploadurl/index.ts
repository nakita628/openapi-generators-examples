import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  CreateUploadUrlResponseSchema,
  IdSchema,
  InternalServerExceptionSchema,
  PresignedS3UrlSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CreateuploadurlModel } from './model'

export const createuploadurl = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    CreateUploadUrlResponse: CreateUploadUrlResponseSchema,
    Id: IdSchema,
    InternalServerException: InternalServerExceptionSchema,
    PresignedS3Url: PresignedS3UrlSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/createuploadurl', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CreateuploadurlModel.CreateUploadUrlHeaders,
    response: {
      200: 'CreateUploadUrlResponse',
      480: 'ThrottlingException',
      481: 'ValidationException',
      482: 'ResourceNotFoundException',
      483: 'ConflictException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Gets a pre-signed S3 write URL that you use to upload the zip archive when importing a bot or a bot locale. ',
      operationId: 'CreateUploadUrl',
    },
  })
