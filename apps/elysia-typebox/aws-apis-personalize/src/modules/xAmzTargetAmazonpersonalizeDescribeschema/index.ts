import { Elysia } from 'elysia'
import {
  ArnSchema,
  AvroSchemaSchema,
  DatasetSchemaSchema,
  DateSchema,
  DescribeSchemaRequestSchema,
  DescribeSchemaResponseSchema,
  DomainSchema,
  InvalidInputExceptionSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribeschemaModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribeschema = new Elysia()
  .model({
    Arn: ArnSchema,
    AvroSchema: AvroSchemaSchema,
    DatasetSchema: DatasetSchemaSchema,
    Date: DateSchema,
    DescribeSchemaRequest: DescribeSchemaRequestSchema,
    DescribeSchemaResponse: DescribeSchemaResponseSchema,
    Domain: DomainSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeSchema', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDescribeschemaModel.DescribeSchemaHeaders,
    body: 'DescribeSchemaRequest',
    response: {
      200: 'DescribeSchemaResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes a schema. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
      operationId: 'DescribeSchema',
    },
  })
