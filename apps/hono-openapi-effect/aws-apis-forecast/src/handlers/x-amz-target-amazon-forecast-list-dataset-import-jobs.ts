import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListDatasetImportJobsResponseSchema,
  ListDatasetImportJobsRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastListDatasetImportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.ListDatasetImportJobs',
  describeRoute({
    operationId: 'ListDatasetImportJobs',
    description:
      'Returns a list of dataset import jobs created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a> operation. For each import job, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the ARN with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetImportJob.html">DescribeDatasetImportJob</a> operation. You can filter the list by providing an array of <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_Filter.html">Filter</a> objects.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListDatasetImportJobsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AmazonForecast.ListDatasetImportJobs'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListDatasetImportJobsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
