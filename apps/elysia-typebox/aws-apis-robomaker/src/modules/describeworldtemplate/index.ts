import { Elysia } from 'elysia'
import {
  ArnSchema,
  ClientRequestTokenSchema,
  CreatedAtSchema,
  DescribeWorldTemplateResponseSchema,
  GenericStringSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedAtSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  TemplateNameSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DescribeworldtemplateModel } from './model'

export const describeworldtemplate = new Elysia()
  .model({
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreatedAt: CreatedAtSchema,
    DescribeWorldTemplateResponse: DescribeWorldTemplateResponseSchema,
    GenericString: GenericStringSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedAt: LastUpdatedAtSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    TemplateName: TemplateNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/describeWorldTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribeworldtemplateModel.DescribeWorldTemplateHeaders,
    body: DescribeworldtemplateModel.DescribeWorldTemplateBody,
    response: {
      200: 'DescribeWorldTemplateResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Describes a world template.',
      operationId: 'DescribeWorldTemplate',
    },
  })
