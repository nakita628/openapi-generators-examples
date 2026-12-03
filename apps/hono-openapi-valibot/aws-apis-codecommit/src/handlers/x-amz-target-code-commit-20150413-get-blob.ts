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
  GetBlobOutputSchema,
  GetBlobInputSchema,
  BlobIdRequiredExceptionSchema,
  InvalidBlobIdExceptionSchema,
  BlobIdDoesNotExistExceptionSchema,
  FileTooLargeExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetBlobHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetBlob',
  describeRoute({
    operationId: 'GetBlob',
    description: 'Returns the base-64 encoded content of an individual blob in a repository.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetBlobOutputSchema) } },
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
        description: 'BlobIdRequiredException',
        content: { 'application/json': { schema: resolver(BlobIdRequiredExceptionSchema) } },
      },
      '484': {
        description: 'InvalidBlobIdException',
        content: { 'application/json': { schema: resolver(InvalidBlobIdExceptionSchema) } },
      },
      '485': {
        description: 'BlobIdDoesNotExistException',
        content: { 'application/json': { schema: resolver(BlobIdDoesNotExistExceptionSchema) } },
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
      '491': {
        description: 'FileTooLargeException',
        content: { 'application/json': { schema: resolver(FileTooLargeExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeCommit_20150413.GetBlob'),
    }),
  ),
  validator('json', GetBlobInputSchema),
  (c) => { throw new Error('Not implemented') },
)
