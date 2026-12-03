import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(BatchGetApplicationRevisionsOutputSchema) },
        },
      },
      '480': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ApplicationDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApplicationNameRequiredExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': { schema: resolver(InvalidApplicationNameExceptionSchema) },
        },
      },
      '483': {
        description: 'RevisionRequiredException',
        content: { 'application/json': { schema: resolver(RevisionRequiredExceptionSchema) } },
      },
      '484': {
        description: 'InvalidRevisionException',
        content: { 'application/json': { schema: resolver(InvalidRevisionExceptionSchema) } },
      },
      '485': {
        description: 'BatchLimitExceededException',
        content: { 'application/json': { schema: resolver(BatchLimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeDeploy_20141006.BatchGetApplicationRevisions'),
    }),
  ),
  validator('json', BatchGetApplicationRevisionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
