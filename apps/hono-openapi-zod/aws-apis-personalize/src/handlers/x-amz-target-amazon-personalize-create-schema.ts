import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
  CreateSchemaResponseSchema,
  CreateSchemaRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeCreateSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateSchema',
  describeRoute({
    operationId: 'CreateSchema',
    description:
      '<p>Creates an Amazon Personalize schema from the specified schema string. The schema you create must be in Avro JSON format.</p> <p>Amazon Personalize recognizes three schema variants. Each schema is associated with a dataset type and has a set of required field and keywords. If you are creating a schema for a dataset in a Domain dataset group, you provide the domain of the Domain dataset group. You specify a schema when you call <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.</p> <p class="title"> <b>Related APIs</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_ListSchemas.html">ListSchemas</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeSchema.html">DescribeSchema</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DeleteSchema.html">DeleteSchema</a> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateSchemaResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonPersonalize.CreateSchema'),
    }),
  ),
  validator('json', CreateSchemaRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
