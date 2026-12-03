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
  CommitRequiredExceptionSchema,
  CommitDoesNotExistExceptionSchema,
  InvalidCommitExceptionSchema,
  TipsDivergenceExceededExceptionSchema,
  BranchNameRequiredExceptionSchema,
  InvalidBranchNameExceptionSchema,
  BranchDoesNotExistExceptionSchema,
  BranchNameIsTagNameExceptionSchema,
  ManualMergeRequiredExceptionSchema,
  ConcurrentReferenceUpdateExceptionSchema,
  MergeBranchesByFastForwardOutputSchema,
  MergeBranchesByFastForwardInputSchema,
  InvalidTargetBranchExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413MergeBranchesByFastForwardHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward',
  describeRoute({
    operationId: 'MergeBranchesByFastForward',
    description: 'Merges two branches using the fast-forward merge strategy.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(MergeBranchesByFastForwardOutputSchema) },
        },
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
        description: 'TipsDivergenceExceededException',
        content: {
          'application/json': { schema: resolver(TipsDivergenceExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'CommitRequiredException',
        content: { 'application/json': { schema: resolver(CommitRequiredExceptionSchema) } },
      },
      '485': {
        description: 'InvalidCommitException',
        content: { 'application/json': { schema: resolver(InvalidCommitExceptionSchema) } },
      },
      '486': {
        description: 'CommitDoesNotExistException',
        content: { 'application/json': { schema: resolver(CommitDoesNotExistExceptionSchema) } },
      },
      '487': {
        description: 'InvalidTargetBranchException',
        content: { 'application/json': { schema: resolver(InvalidTargetBranchExceptionSchema) } },
      },
      '488': {
        description: 'InvalidBranchNameException',
        content: { 'application/json': { schema: resolver(InvalidBranchNameExceptionSchema) } },
      },
      '489': {
        description: 'BranchNameRequiredException',
        content: { 'application/json': { schema: resolver(BranchNameRequiredExceptionSchema) } },
      },
      '490': {
        description: 'BranchNameIsTagNameException',
        content: { 'application/json': { schema: resolver(BranchNameIsTagNameExceptionSchema) } },
      },
      '491': {
        description: 'BranchDoesNotExistException',
        content: { 'application/json': { schema: resolver(BranchDoesNotExistExceptionSchema) } },
      },
      '492': {
        description: 'ManualMergeRequiredException',
        content: { 'application/json': { schema: resolver(ManualMergeRequiredExceptionSchema) } },
      },
      '493': {
        description: 'ConcurrentReferenceUpdateException',
        content: {
          'application/json': { schema: resolver(ConcurrentReferenceUpdateExceptionSchema) },
        },
      },
      '494': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '495': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '496': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '497': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '498': {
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
      'x-amz-target': v.literal('CodeCommit_20150413.MergeBranchesByFastForward'),
    }),
  ),
  validator('json', MergeBranchesByFastForwardInputSchema),
  (c) => { throw new Error('Not implemented') },
)
