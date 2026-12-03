import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(ApprovalRuleTemplateNameRequiredExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'InvalidApprovalRuleTemplateNameException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidApprovalRuleTemplateNameExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'ApprovalRuleTemplateDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ApprovalRuleTemplateDoesNotExistExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'MaximumRuleTemplatesAssociatedWithRepositoryException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema,
                ),
              ),
            },
          },
        },
        '484': {
          description: 'RepositoryNameRequiredException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidRepositoryNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'RepositoryDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'EncryptionIntegrityChecksFailedException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'EncryptionKeyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'EncryptionKeyDisabledException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'EncryptionKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'EncryptionKeyUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(AssociateApprovalRuleTemplateWithRepositoryInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
