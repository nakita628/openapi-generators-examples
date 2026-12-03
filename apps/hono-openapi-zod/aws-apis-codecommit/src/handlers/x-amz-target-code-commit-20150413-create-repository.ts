import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  CreateRepositoryOutputSchema,
  CreateRepositoryInputSchema,
  RepositoryNameExistsExceptionSchema,
  InvalidRepositoryDescriptionExceptionSchema,
  RepositoryLimitExceededExceptionSchema,
  InvalidTagsMapExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidSystemTagUsageExceptionSchema,
  TagPolicyExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413CreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateRepository',
  describeRoute({
    operationId: 'CreateRepository',
    description: 'Creates a new, empty repository.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateRepositoryOutputSchema) } },
      },
      '480': {
        description: 'RepositoryNameExistsException',
        content: { 'application/json': { schema: resolver(RepositoryNameExistsExceptionSchema) } },
      },
      '481': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidRepositoryNameException',
        content: { 'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRepositoryDescriptionException',
        content: {
          'application/json': { schema: resolver(InvalidRepositoryDescriptionExceptionSchema) },
        },
      },
      '484': {
        description: 'RepositoryLimitExceededException',
        content: {
          'application/json': { schema: resolver(RepositoryLimitExceededExceptionSchema) },
        },
      },
      '485': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '486': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '487': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '488': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '489': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
        },
      },
      '490': {
        description: 'InvalidTagsMapException',
        content: { 'application/json': { schema: resolver(InvalidTagsMapExceptionSchema) } },
      },
      '491': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '492': {
        description: 'InvalidSystemTagUsageException',
        content: { 'application/json': { schema: resolver(InvalidSystemTagUsageExceptionSchema) } },
      },
      '493': {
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
      'x-amz-target': z.literal('CodeCommit_20150413.CreateRepository'),
    }),
  ),
  validator('json', CreateRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
