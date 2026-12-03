import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeCommit_20150413.UpdatePullRequestTitle'),
    }),
  ),
  validator('json', UpdatePullRequestTitleInputSchema),
  (c) => { throw new Error('Not implemented') },
)
