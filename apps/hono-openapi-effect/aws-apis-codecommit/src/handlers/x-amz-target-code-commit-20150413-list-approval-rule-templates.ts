import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidContinuationTokenExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  ListApprovalRuleTemplatesOutputSchema,
  ListApprovalRuleTemplatesInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListApprovalRuleTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
  describeRoute({
    operationId: 'ListApprovalRuleTemplates',
    description:
      'Lists all approval rule templates in the specified AWS Region in your AWS account. If an AWS Region is not specified, the AWS Region where you are signed in is used.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListApprovalRuleTemplatesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidMaxResultsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidMaxResultsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidContinuationTokenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.ListApprovalRuleTemplates'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListApprovalRuleTemplatesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
