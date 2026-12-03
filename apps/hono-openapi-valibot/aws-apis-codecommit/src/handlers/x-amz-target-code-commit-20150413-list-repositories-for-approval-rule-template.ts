import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidContinuationTokenExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  ListRepositoriesForApprovalRuleTemplateOutputSchema,
  ListRepositoriesForApprovalRuleTemplateInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
    describeRoute({
      operationId: 'ListRepositoriesForApprovalRuleTemplate',
      description: 'Lists all repositories associated with the specified approval rule template.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListRepositoriesForApprovalRuleTemplateOutputSchema),
            },
          },
        },
        '480': {
          description: 'ApprovalRuleTemplateNameRequiredException',
          content: {
            'application/json': {
              schema: resolver(ApprovalRuleTemplateNameRequiredExceptionSchema),
            },
          },
        },
        '481': {
          description: 'InvalidApprovalRuleTemplateNameException',
          content: {
            'application/json': {
              schema: resolver(InvalidApprovalRuleTemplateNameExceptionSchema),
            },
          },
        },
        '482': {
          description: 'ApprovalRuleTemplateDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(ApprovalRuleTemplateDoesNotExistExceptionSchema),
            },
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
        'x-amz-target': v.literal('CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate'),
      }),
    ),
    validator('json', ListRepositoriesForApprovalRuleTemplateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
