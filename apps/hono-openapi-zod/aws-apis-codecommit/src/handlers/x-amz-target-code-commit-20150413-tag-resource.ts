import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  InvalidTagsMapExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidSystemTagUsageExceptionSchema,
  TagPolicyExceptionSchema,
  ResourceArnRequiredExceptionSchema,
  InvalidResourceArnExceptionSchema,
  TagResourceInputSchema,
  TagsMapRequiredExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Adds or updates tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '482': {
        description: 'ResourceArnRequiredException',
        content: { 'application/json': { schema: resolver(ResourceArnRequiredExceptionSchema) } },
      },
      '483': {
        description: 'InvalidResourceArnException',
        content: { 'application/json': { schema: resolver(InvalidResourceArnExceptionSchema) } },
      },
      '484': {
        description: 'TagsMapRequiredException',
        content: { 'application/json': { schema: resolver(TagsMapRequiredExceptionSchema) } },
      },
      '485': {
        description: 'InvalidTagsMapException',
        content: { 'application/json': { schema: resolver(InvalidTagsMapExceptionSchema) } },
      },
      '486': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '487': {
        description: 'InvalidSystemTagUsageException',
        content: { 'application/json': { schema: resolver(InvalidSystemTagUsageExceptionSchema) } },
      },
      '488': {
        description: 'TagPolicyException',
        content: { 'application/json': { schema: resolver(TagPolicyExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeCommit_20150413.TagResource'),
    }),
  ),
  validator('json', TagResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
