import { Elysia } from 'elysia'
import {
  ArnSchema,
  ClientRequestTokenSchema,
  CreateWorldTemplateResponseSchema,
  CreatedAtSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  TagMapSchema,
  TagValueSchema,
  TemplateNameSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { CreateworldtemplateModel } from './model'

export const createworldtemplate = new Elysia()
  .model({
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreateWorldTemplateResponse: CreateWorldTemplateResponseSchema,
    CreatedAt: CreatedAtSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    TemplateName: TemplateNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/createWorldTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreateworldtemplateModel.CreateWorldTemplateHeaders,
    body: CreateworldtemplateModel.CreateWorldTemplateBody,
    response: {
      200: 'CreateWorldTemplateResponse',
      480: 'InvalidParameterException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'LimitExceededException',
      484: 'ThrottlingException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Creates a world template.',
      operationId: 'CreateWorldTemplate',
    },
  })
