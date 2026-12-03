import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRepositoryNameExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  RepositoryNamesRequiredExceptionSchema,
  MaximumRepositoryNamesExceededExceptionSchema,
  BatchGetRepositoriesOutputSchema,
  BatchGetRepositoriesInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413BatchGetRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories',
  describeRoute({
    operationId: 'BatchGetRepositories',
    description:
      '<p>Returns information about one or more repositories.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetRepositoriesOutputSchema) } },
      },
      '480': {
        description: 'RepositoryNamesRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNamesRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'MaximumRepositoryNamesExceededException',
        content: {
          'application/json': { schema: resolver(MaximumRepositoryNamesExceededExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '483': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '484': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '485': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '486': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '487': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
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
      'x-amz-target': z.literal('CodeCommit_20150413.BatchGetRepositories'),
    }),
  ),
  validator('json', BatchGetRepositoriesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
