import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(UpdatePullRequestTitleOutputSchema) } },
      },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': { schema: resolver(PullRequestDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: { 'application/json': { schema: resolver(InvalidPullRequestIdExceptionSchema) } },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: { 'application/json': { schema: resolver(PullRequestIdRequiredExceptionSchema) } },
      },
      '483': {
        description: 'TitleRequiredException',
        content: { 'application/json': { schema: resolver(TitleRequiredExceptionSchema) } },
      },
      '484': {
        description: 'InvalidTitleException',
        content: { 'application/json': { schema: resolver(InvalidTitleExceptionSchema) } },
      },
      '485': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': { schema: resolver(PullRequestAlreadyClosedExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeCommit_20150413.UpdatePullRequestTitle'),
    }),
  ),
  validator('json', UpdatePullRequestTitleInputSchema),
  (c) => { throw new Error('Not implemented') },
)
