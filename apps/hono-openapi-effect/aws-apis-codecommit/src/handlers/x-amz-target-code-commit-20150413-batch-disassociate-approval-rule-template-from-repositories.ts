import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema,
                ),
              ),
            },
          },
        },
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
          description: 'RepositoryNamesRequiredException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RepositoryNamesRequiredExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'MaximumRepositoryNamesExceededException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MaximumRepositoryNamesExceededExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'EncryptionIntegrityChecksFailedException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'EncryptionKeyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'EncryptionKeyDisabledException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'EncryptionKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
            },
          },
        },
        '489': {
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
            'CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
