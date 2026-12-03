import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
  DataRepositoryAssociationNotFoundSchema,
  DescribeDataRepositoryAssociationsResponseSchema,
  DescribeDataRepositoryAssociationsRequestSchema,
  InvalidDataRepositoryTypeSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeDataRepositoryAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeDataRepositoryAssociations',
    describeRoute({
      operationId: 'DescribeDataRepositoryAssociations',
      description:
        "<p>Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository associations, if one or more <code>AssociationIds</code> values are provided in the request, or if filters are used in the request. Data repository associations are supported on Amazon File Cache resources and all Amazon FSx for Lustre file systems excluding <code>Scratch_1</code> deployment types.</p> <p>You can use filters to narrow the response to include just data repository associations for specific file systems (use the <code>file-system-id</code> filter with the ID of the file system) or caches (use the <code>file-cache-id</code> filter with the ID of the cache), or data repository associations for a specific repository type (use the <code>data-repository-type</code> filter with a value of <code>S3</code> or <code>NFS</code>). If you don't use filters, the response returns all data repository associations owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling.</p> <p>When retrieving all data repository associations, you can paginate the response by using the optional <code>MaxResults</code> parameter to limit the number of data repository associations returned in a response. If more data repository associations remain, a <code>NextToken</code> value is returned in the response. In this case, send a later request with the <code>NextToken</code> request parameter set to the value of <code>NextToken</code> from the last response.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeDataRepositoryAssociationsResponseSchema),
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
          description: 'DataRepositoryAssociationNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataRepositoryAssociationNotFoundSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidDataRepositoryType',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidDataRepositoryTypeSchema)),
            },
          },
        },
        '484': {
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
            'AWSSimbaAPIService_v20180301.DescribeDataRepositoryAssociations',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeDataRepositoryAssociationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
