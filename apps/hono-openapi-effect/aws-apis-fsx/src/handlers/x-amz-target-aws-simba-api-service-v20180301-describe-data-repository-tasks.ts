import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
  DataRepositoryTaskNotFoundSchema,
  DescribeDataRepositoryTasksResponseSchema,
  DescribeDataRepositoryTasksRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeDataRepositoryTasksHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks',
    describeRoute({
      operationId: 'DescribeDataRepositoryTasks',
      description:
        "<p>Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository tasks, if one or more <code>TaskIds</code> values are provided in the request, or if filters are used in the request. You can use filters to narrow the response to include just tasks for specific file systems or caches, or tasks in a specific lifecycle state. Otherwise, it returns all data repository tasks owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling.</p> <p>When retrieving all tasks, you can paginate the response by using the optional <code>MaxResults</code> parameter to limit the number of tasks returned in a response. If more tasks remain, a <code>NextToken</code> value is returned in the response. In this case, send a later request with the <code>NextToken</code> request parameter set to the value of <code>NextToken</code> from the last response.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeDataRepositoryTasksResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BadRequest',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '481': {
          description: 'FileSystemNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileSystemNotFoundSchema)),
            },
          },
        },
        '482': {
          description: 'DataRepositoryTaskNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataRepositoryTaskNotFoundSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
          'x-amz-target': Schema.Literal(
            'AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeDataRepositoryTasksRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
