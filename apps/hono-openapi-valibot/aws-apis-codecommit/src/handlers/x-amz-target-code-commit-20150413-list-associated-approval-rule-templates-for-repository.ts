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
  InvalidContinuationTokenExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
  ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    describeRoute({
      operationId: 'ListAssociatedApprovalRuleTemplatesForRepository',
      description:
        'Lists all approval rule templates that are associated with a specified repository.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema),
            },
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
          content: {
            'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) },
          },
        },
        '482': {
          description: 'RepositoryDoesNotExistException',
          content: {
            'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidMaxResultsException',
          content: { 'application/json': { schema: resolver(InvalidMaxResultsExceptionSchema) } },
        },
        '484': {
          description: 'InvalidContinuationTokenException',
          content: {
            'application/json': { schema: resolver(InvalidContinuationTokenExceptionSchema) },
          },
        },
        '485': {
          description: 'EncryptionIntegrityChecksFailedException',
          content: {
            'application/json': {
              schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema),
            },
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
          content: {
            'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) },
          },
        },
        '488': {
          description: 'EncryptionKeyNotFoundException',
          content: {
            'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) },
          },
        },
        '489': {
          description: 'EncryptionKeyUnavailableException',
          content: {
            'application/json': { schema: resolver(EncryptionKeyUnavailableExceptionSchema) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
        'x-amz-target': v.literal(
          'CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
        ),
      }),
    ),
    validator('json', ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
