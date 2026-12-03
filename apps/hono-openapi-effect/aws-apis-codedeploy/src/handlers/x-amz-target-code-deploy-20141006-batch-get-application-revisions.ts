import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BatchGetApplicationRevisionsOutputSchema,
  BatchGetApplicationRevisionsInputSchema,
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  RevisionRequiredExceptionSchema,
  InvalidRevisionExceptionSchema,
  BatchLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetApplicationRevisions',
  describeRoute({
    operationId: 'BatchGetApplicationRevisions',
    description:
      'Gets information about one or more application revisions. The maximum number of application revisions that can be returned is 25.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchGetApplicationRevisionsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'RevisionRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RevisionRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidRevisionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRevisionExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'BatchLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BatchLimitExceededExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.BatchGetApplicationRevisions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BatchGetApplicationRevisionsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
