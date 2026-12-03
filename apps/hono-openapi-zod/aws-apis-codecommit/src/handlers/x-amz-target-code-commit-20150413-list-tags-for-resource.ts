import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  ListTagsForResourceOutputSchema,
  ListTagsForResourceInputSchema,
  ResourceArnRequiredExceptionSchema,
  InvalidResourceArnExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      'Gets information about AWS tags for a specified Amazon Resource Name (ARN) in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the<i> AWS CodeCommit User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceOutputSchema) } },
      },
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
      'x-amz-target': z.literal('CodeCommit_20150413.ListTagsForResource'),
    }),
  ),
  validator('json', ListTagsForResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
