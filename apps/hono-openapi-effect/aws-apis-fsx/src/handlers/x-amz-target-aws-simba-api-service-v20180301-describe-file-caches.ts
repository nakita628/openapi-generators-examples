import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  FileCacheNotFoundSchema,
  DescribeFileCachesResponseSchema,
  DescribeFileCachesRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeFileCachesHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeFileCaches',
  describeRoute({
    operationId: 'DescribeFileCaches',
    description:
      "<p>Returns the description of a specific Amazon File Cache resource, if a <code>FileCacheIds</code> value is provided for that cache. Otherwise, it returns descriptions of all caches owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling.</p> <p>When retrieving all cache descriptions, you can optionally specify the <code>MaxResults</code> parameter to limit the number of descriptions in a response. If more cache descriptions remain, the operation returns a <code>NextToken</code> value in the response. In this case, send a later request with the <code>NextToken</code> request parameter set to the value of <code>NextToken</code> from the last response.</p> <p>This operation is used in an iterative process to retrieve a list of your cache descriptions. <code>DescribeFileCaches</code> is called first without a <code>NextToken</code>value. Then the operation continues to be called with the <code>NextToken</code> parameter set to the value of the last <code>NextToken</code> value until a response has no <code>NextToken</code>.</p> <p>When using this operation, keep the following in mind:</p> <ul> <li> <p>The implementation might return fewer than <code>MaxResults</code> cache descriptions while still including a <code>NextToken</code> value.</p> </li> <li> <p>The order of caches returned in the response of one <code>DescribeFileCaches</code> call and the order of caches returned across the responses of a multicall iteration is unspecified.</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeFileCachesResponseSchema)),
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
        description: 'FileCacheNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FileCacheNotFoundSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.DescribeFileCaches'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeFileCachesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
