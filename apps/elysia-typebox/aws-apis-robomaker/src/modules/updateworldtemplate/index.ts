import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatedAtSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedAtSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  TemplateNameSchema,
  ThrottlingExceptionSchema,
  UpdateWorldTemplateResponseSchema,
} from '../../components/schemas'
import { UpdateworldtemplateModel } from './model'

export const updateworldtemplate = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedAt: LastUpdatedAtSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    TemplateName: TemplateNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateWorldTemplateResponse: UpdateWorldTemplateResponseSchema,
  })
  .post('/updateWorldTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateworldtemplateModel.UpdateWorldTemplateHeaders,
    body: UpdateworldtemplateModel.UpdateWorldTemplateBody,
    response: {
      200: 'UpdateWorldTemplateResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Updates a world template.',
      operationId: 'UpdateWorldTemplate',
    },
  })
