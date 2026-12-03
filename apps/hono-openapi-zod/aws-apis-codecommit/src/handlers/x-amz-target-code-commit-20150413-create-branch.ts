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
  CreateBranchInputSchema,
  BranchNameRequiredExceptionSchema,
  BranchNameExistsExceptionSchema,
  InvalidBranchNameExceptionSchema,
  CommitIdRequiredExceptionSchema,
  InvalidCommitIdExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413CreateBranchHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateBranch',
  describeRoute({
    operationId: 'CreateBranch',
    description:
      "<p>Creates a branch in a repository and points the branch to a commit.</p> <note> <p>Calling the create branch operation does not set a repository's default branch. To do this, call the update default branch operation.</p> </note>",
    responses: {
      '200': { description: 'Success' },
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
        description: 'BranchNameRequiredException',
        content: { 'application/json': { schema: resolver(BranchNameRequiredExceptionSchema) } },
      },
      '484': {
        description: 'BranchNameExistsException',
        content: { 'application/json': { schema: resolver(BranchNameExistsExceptionSchema) } },
      },
      '485': {
        description: 'InvalidBranchNameException',
        content: { 'application/json': { schema: resolver(InvalidBranchNameExceptionSchema) } },
      },
      '486': {
        description: 'CommitIdRequiredException',
        content: { 'application/json': { schema: resolver(CommitIdRequiredExceptionSchema) } },
      },
      '487': {
        description: 'CommitDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommitDoesNotExistExceptionSchema) } },
      },
      '488': {
        description: 'InvalidCommitIdException',
        content: { 'application/json': { schema: resolver(InvalidCommitIdExceptionSchema) } },
      },
      '489': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '490': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '491': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '492': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '493': {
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
      'x-amz-target': z.literal('CodeCommit_20150413.CreateBranch'),
    }),
  ),
  validator('json', CreateBranchInputSchema),
  (c) => { throw new Error('Not implemented') },
)
