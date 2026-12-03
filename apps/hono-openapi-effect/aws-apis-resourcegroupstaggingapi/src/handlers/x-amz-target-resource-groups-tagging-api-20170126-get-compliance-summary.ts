import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConstraintViolationExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottledExceptionSchema,
  GetComplianceSummaryOutputSchema,
  GetComplianceSummaryInputSchema,
} from '../components'

export const xAmzTargetResourceGroupsTaggingApi20170126GetComplianceSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary',
    describeRoute({
      operationId: 'GetComplianceSummary',
      description:
        '<p>Returns a table that shows counts of resources that are noncompliant with their tag policies.</p> <p>For more information on tag policies, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">Tag Policies</a> in the <i>Organizations User Guide.</i> </p> <p>You can call this operation only from the organization\'s management account and from the us-east-1 Region.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetComplianceSummaryOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ConstraintViolationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConstraintViolationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottledException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledExceptionSchema)),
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
          PaginationToken: Schema.optionalKey(Schema.String),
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
          'x-amz-target': Schema.Literal('ResourceGroupsTaggingAPI_20170126.GetComplianceSummary'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetComplianceSummaryInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
