import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  RepositoryNamesRequiredExceptionSchema,
  MaximumRepositoryNamesExceededExceptionSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
    describeRoute({
      operationId: 'BatchDisassociateApprovalRuleTemplateFromRepositories',
      description:
        'Removes the association between an approval rule template and one or more specified repositories. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema),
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
          description: 'RepositoryNamesRequiredException',
          content: {
            'application/json': { schema: resolver(RepositoryNamesRequiredExceptionSchema) },
          },
        },
        '484': {
          description: 'MaximumRepositoryNamesExceededException',
          content: {
            'application/json': { schema: resolver(MaximumRepositoryNamesExceededExceptionSchema) },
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
        'x-amz-target': z.literal(
          'CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
        ),
      }),
    ),
    validator('json', BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
