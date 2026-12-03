import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  RepositoryNameExistsExceptionSchema,
  UpdateRepositoryNameInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413UpdateRepositoryNameHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName',
  describeRoute({
    operationId: 'UpdateRepositoryName',
    description:
      'Renames a repository. The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. The suffix .git is prohibited. For more information about the limits on repository names, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html">Limits</a> in the AWS CodeCommit User Guide.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'RepositoryNameExistsException',
        content: { 'application/json': { schema: resolver(RepositoryNameExistsExceptionSchema) } },
      },
      '482': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeCommit_20150413.UpdateRepositoryName'),
    }),
  ),
  validator('json', UpdateRepositoryNameInputSchema),
  (c) => { throw new Error('Not implemented') },
)
