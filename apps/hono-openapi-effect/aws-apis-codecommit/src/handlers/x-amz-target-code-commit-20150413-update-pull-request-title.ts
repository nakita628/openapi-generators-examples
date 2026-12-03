import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TitleRequiredExceptionSchema,
  InvalidTitleExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  UpdatePullRequestTitleOutputSchema,
  UpdatePullRequestTitleInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdatePullRequestTitleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle',
  describeRoute({
    operationId: 'UpdatePullRequestTitle',
    description: 'Replaces the title of a pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdatePullRequestTitleOutputSchema)),
          },
        },
      },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TitleRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TitleRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidTitleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTitleExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PullRequestAlreadyClosedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.UpdatePullRequestTitle'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdatePullRequestTitleInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
