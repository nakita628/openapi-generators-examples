import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  ListApplicationRevisionsOutputSchema,
  ListApplicationRevisionsInputSchema,
  InvalidSortByExceptionSchema,
  InvalidSortOrderExceptionSchema,
  InvalidBucketNameFilterExceptionSchema,
  InvalidKeyPrefixFilterExceptionSchema,
  BucketNameFilterRequiredExceptionSchema,
  InvalidDeployedStateFilterExceptionSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListApplicationRevisionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListApplicationRevisions',
  describeRoute({
    operationId: 'ListApplicationRevisions',
    description: 'Lists information about revisions for an application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApplicationRevisionsOutputSchema) } },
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
        description: 'InvalidSortByException',
        content: { 'application/json': { schema: resolver(InvalidSortByExceptionSchema) } },
      },
      '484': {
        description: 'InvalidSortOrderException',
        content: { 'application/json': { schema: resolver(InvalidSortOrderExceptionSchema) } },
      },
      '485': {
        description: 'InvalidBucketNameFilterException',
        content: {
          'application/json': { schema: resolver(InvalidBucketNameFilterExceptionSchema) },
        },
      },
      '486': {
        description: 'InvalidKeyPrefixFilterException',
        content: {
          'application/json': { schema: resolver(InvalidKeyPrefixFilterExceptionSchema) },
        },
      },
      '487': {
        description: 'BucketNameFilterRequiredException',
        content: {
          'application/json': { schema: resolver(BucketNameFilterRequiredExceptionSchema) },
        },
      },
      '488': {
        description: 'InvalidDeployedStateFilterException',
        content: {
          'application/json': { schema: resolver(InvalidDeployedStateFilterExceptionSchema) },
        },
      },
      '489': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ nextToken: v.string() }))),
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
      'x-amz-target': v.literal('CodeDeploy_20141006.ListApplicationRevisions'),
    }),
  ),
  validator('json', ListApplicationRevisionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
