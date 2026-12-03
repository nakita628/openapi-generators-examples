import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatedAtSchema,
  DescribeWorldResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  JsonSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DescribeworldModel } from './model'

export const describeworld = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    DescribeWorldResponse: DescribeWorldResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Json: JsonSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/describeWorld', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribeworldModel.DescribeWorldHeaders,
    body: DescribeworldModel.DescribeWorldBody,
    response: {
      200: 'DescribeWorldResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: { tags: [], description: 'Describes a world.', operationId: 'DescribeWorld' },
  })
