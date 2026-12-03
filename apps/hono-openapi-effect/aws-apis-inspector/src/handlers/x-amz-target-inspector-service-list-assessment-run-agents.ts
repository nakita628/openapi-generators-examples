import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ListAssessmentRunAgentsResponseSchema,
  ListAssessmentRunAgentsRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceListAssessmentRunAgentsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListAssessmentRunAgents',
  describeRoute({
    operationId: 'ListAssessmentRunAgents',
    description:
      'Lists the agents of the assessment runs that are specified by the ARNs of the assessment runs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListAssessmentRunAgentsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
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
      '482': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NoSuchEntityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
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
        'x-amz-target': Schema.Literal('InspectorService.ListAssessmentRunAgents'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListAssessmentRunAgentsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
