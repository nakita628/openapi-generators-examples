import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApprovalRuleTemplateNameRequiredExceptionSchema,
  InvalidApprovalRuleTemplateNameExceptionSchema,
  ApprovalRuleTemplateDoesNotExistExceptionSchema,
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  DisassociateApprovalRuleTemplateFromRepositoryInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
    describeRoute({
      operationId: 'DisassociateApprovalRuleTemplateFromRepository',
      description:
        'Removes the association between a template and a repository so that approval rules based on the template are not automatically created when pull requests are created in the specified repository. This does not delete any approval rules previously created for pull requests through the template association.',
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
          description: 'RepositoryNameRequiredException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidRepositoryNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'RepositoryDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'EncryptionIntegrityChecksFailedException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
              ),
            },
          },
        },
        '487': {
          description: 'EncryptionKeyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'EncryptionKeyDisabledException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'EncryptionKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
            },
          },
        },
        '490': {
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
            'CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DisassociateApprovalRuleTemplateFromRepositoryInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
