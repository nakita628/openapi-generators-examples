import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  CommitDoesNotExistExceptionSchema,
  InvalidCommitExceptionSchema,
  PathRequiredExceptionSchema,
  InvalidPathExceptionSchema,
  FileDoesNotExistExceptionSchema,
  FileTooLargeExceptionSchema,
  GetFileOutputSchema,
  GetFileInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetFileHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetFile',
  describeRoute({
    operationId: 'GetFile',
    description: 'Returns the base-64 encoded contents of a specified file and its metadata.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetFileOutputSchema) } },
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
        description: 'InvalidCommitException',
        content: { 'application/json': { schema: resolver(InvalidCommitExceptionSchema) } },
      },
      '484': {
        description: 'CommitDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommitDoesNotExistExceptionSchema) } },
      },
      '485': {
        description: 'PathRequiredException',
        content: { 'application/json': { schema: resolver(PathRequiredExceptionSchema) } },
      },
      '486': {
        description: 'InvalidPathException',
        content: { 'application/json': { schema: resolver(InvalidPathExceptionSchema) } },
      },
      '487': {
        description: 'FileDoesNotExistException',
        content: { 'application/json': { schema: resolver(FileDoesNotExistExceptionSchema) } },
      },
      '488': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '489': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '490': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '491': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '492': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
      '493': {
        description: 'FileTooLargeException',
        content: { 'application/json': { schema: resolver(FileTooLargeExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeCommit_20150413.GetFile'),
    }),
  ),
  validator('json', GetFileInputSchema),
  (c) => { throw new Error('Not implemented') },
)
