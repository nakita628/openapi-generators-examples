import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssociateApprovalRuleTemplateWithRepositoryInputSchema,
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema,
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
    describeRoute({
      operationId: 'AssociateApprovalRuleTemplateWithRepository',
      description:
        'Creates an association between an approval rule template and a specified repository. Then, the next time a pull request is created in the repository where the destination reference (if specified) matches the destination reference (branch) for the pull request, an approval rule that matches the template conditions is automatically created for that pull request. If no destination references are specified in the template, an approval rule that matches the template contents is created for all pull requests in that repository.',
      responses: {
        '200': { description: 'Success' },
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
          description: 'MaximumRuleTemplatesAssociatedWithRepositoryException',
          content: {
            'application/json': {
              schema: resolver(MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema),
            },
          },
        },
        '484': {
          description: 'RepositoryNameRequiredException',
          content: {
            'application/json': { schema: resolver(RepositoryNameRequiredExceptionSchema) },
          },
        },
        '485': {
          description: 'InvalidRepositoryNameException',
          content: {
            'application/json': { schema: resolver(InvalidRepositoryNameExceptionSchema) },
          },
        },
        '486': {
          description: 'RepositoryDoesNotExistException',
          content: {
            'application/json': { schema: resolver(RepositoryDoesNotExistExceptionSchema) },
          },
        },
        '487': {
          description: 'EncryptionIntegrityChecksFailedException',
          content: {
            'application/json': {
              schema: resolver(EncryptionIntegrityChecksFailedExceptionSchema),
            },
          },
        },
        '488': {
          description: 'EncryptionKeyAccessDeniedException',
          content: {
            'application/json': { schema: resolver(EncryptionKeyAccessDeniedExceptionSchema) },
          },
        },
        '489': {
          description: 'EncryptionKeyDisabledException',
          content: {
            'application/json': { schema: resolver(EncryptionKeyDisabledExceptionSchema) },
          },
        },
        '490': {
          description: 'EncryptionKeyNotFoundException',
          content: {
            'application/json': { schema: resolver(EncryptionKeyNotFoundExceptionSchema) },
          },
        },
        '491': {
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
          'CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
        ),
      }),
    ),
    validator('json', AssociateApprovalRuleTemplateWithRepositoryInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
