import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  RevisionIdRequiredExceptionSchema,
  RevisionNotCurrentExceptionSchema,
  OverridePullRequestApprovalRulesInputSchema,
  InvalidOverrideStatusExceptionSchema,
  OverrideStatusRequiredExceptionSchema,
  OverrideAlreadySetExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules',
  describeRoute({
    operationId: 'OverridePullRequestApprovalRules',
    description:
      'Sets aside (overrides) all approval rule requirements for a specified pull request.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': { schema: resolver(PullRequestDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: { 'application/json': { schema: resolver(InvalidPullRequestIdExceptionSchema) } },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: { 'application/json': { schema: resolver(PullRequestIdRequiredExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRevisionIdException',
        content: { 'application/json': { schema: resolver(InvalidRevisionIdExceptionSchema) } },
      },
      '484': {
        description: 'RevisionIdRequiredException',
        content: { 'application/json': { schema: resolver(RevisionIdRequiredExceptionSchema) } },
      },
      '485': {
        description: 'InvalidOverrideStatusException',
        content: { 'application/json': { schema: resolver(InvalidOverrideStatusExceptionSchema) } },
      },
      '486': {
        description: 'OverrideStatusRequiredException',
        content: {
          'application/json': { schema: resolver(OverrideStatusRequiredExceptionSchema) },
        },
      },
      '487': {
        description: 'OverrideAlreadySetException',
        content: { 'application/json': { schema: resolver(OverrideAlreadySetExceptionSchema) } },
      },
      '488': {
        description: 'RevisionNotCurrentException',
        content: { 'application/json': { schema: resolver(RevisionNotCurrentExceptionSchema) } },
      },
      '489': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': { schema: resolver(PullRequestAlreadyClosedExceptionSchema) },
        },
      },
      '490': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': { schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema) },
        },
      },
      '491': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
        },
      },
      '492': {
        description: 'EncryptionKeyDisabledException',
        content: { 'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) } },
      },
      '493': {
        description: 'EncryptionKeyNotFoundException',
        content: { 'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) } },
      },
      '494': {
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
      'x-amz-target': v.literal('CodeCommit_20150413.OverridePullRequestApprovalRules'),
    }),
  ),
  validator('json', OverridePullRequestApprovalRulesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
