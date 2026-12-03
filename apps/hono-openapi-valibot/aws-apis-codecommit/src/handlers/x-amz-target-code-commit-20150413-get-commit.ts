import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  CommitIdRequiredExceptionSchema,
  InvalidCommitIdExceptionSchema,
  GetCommitOutputSchema,
  GetCommitInputSchema,
  CommitIdDoesNotExistExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetCommit',
  describeRoute({
    operationId: 'GetCommit',
    description:
      'Returns information about a commit, including commit message and committer information.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCommitOutputSchema) } },
      },
      '480': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '482': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'CommitIdRequiredException',
        content: { 'application/json': { schema: resolver(CommitIdRequiredExceptionSchema) } },
      },
      '484': {
        description: 'InvalidCommitIdException',
        content: { 'application/json': { schema: resolver(InvalidCommitIdExceptionSchema) } },
      },
      '485': {
        description: 'CommitIdDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommitIdDoesNotExistExceptionSchema) } },
      },
      '486': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '487': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '488': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '489': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '490': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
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
      'x-amz-target': v.literal('CodeCommit_20150413.GetCommit'),
    }),
  ),
  validator('json', GetCommitInputSchema),
  (c) => { throw new Error('Not implemented') },
)
