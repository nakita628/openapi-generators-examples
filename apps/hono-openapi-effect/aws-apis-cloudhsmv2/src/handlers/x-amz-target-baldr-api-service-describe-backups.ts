import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CloudHsmTagExceptionSchema,
  DescribeBackupsResponseSchema,
  DescribeBackupsRequestSchema,
} from '../components'

export const xAmzTargetBaldrApiServiceDescribeBackupsHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.DescribeBackups',
  describeRoute({
    operationId: 'DescribeBackups',
    description:
      '<p>Gets information about backups of AWS CloudHSM clusters.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the backups. When the response contains only a subset of backups, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>DescribeBackups</code> request to get more backups. When you receive a response with no <code>NextToken</code> (or an empty or null value), that means there are no more backups to get.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeBackupsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'CloudHsmAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmAccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CloudHsmInternalFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmInternalFailureExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CloudHsmInvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmInvalidRequestExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CloudHsmResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmResourceNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CloudHsmServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmServiceExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'CloudHsmTagException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmTagExceptionSchema)),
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
        'x-amz-target': Schema.Literal('BaldrApiService.DescribeBackups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeBackupsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
