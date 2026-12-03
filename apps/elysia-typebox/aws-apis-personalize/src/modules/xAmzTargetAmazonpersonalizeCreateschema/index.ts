import { Elysia } from 'elysia'
import {
  ArnSchema,
  AvroSchemaSchema,
  CreateSchemaRequestSchema,
  CreateSchemaResponseSchema,
  DomainSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceAlreadyExistsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeCreateschemaModel } from './model'

export const xAmzTargetAmazonpersonalizeCreateschema = new Elysia()
  .model({
    Arn: ArnSchema,
    AvroSchema: AvroSchemaSchema,
    CreateSchemaRequest: CreateSchemaRequestSchema,
    CreateSchemaResponse: CreateSchemaResponseSchema,
    Domain: DomainSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.CreateSchema', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeCreateschemaModel.CreateSchemaHeaders,
    body: 'CreateSchemaRequest',
    response: {
      200: 'CreateSchemaResponse',
      480: 'InvalidInputException',
      481: 'ResourceAlreadyExistsException',
      482: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an Amazon Personalize schema from the specified schema string. The schema you create must be in Avro JSON format.</p> <p>Amazon Personalize recognizes three schema variants. Each schema is associated with a dataset type and has a set of required field and keywords. If you are creating a schema for a dataset in a Domain dataset group, you provide the domain of the Domain dataset group. You specify a schema when you call <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.</p> <p class="title"> <b>Related APIs</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListSchemas.html">ListSchemas</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSchema.html">DescribeSchema</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DeleteSchema.html">DeleteSchema</a> </p> </li> </ul>',
      operationId: 'CreateSchema',
    },
  })
