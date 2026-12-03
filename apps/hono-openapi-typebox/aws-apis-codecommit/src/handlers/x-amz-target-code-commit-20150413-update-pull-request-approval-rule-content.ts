import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  ApprovalRuleNameRequiredExceptionSchema,
  InvalidApprovalRuleNameExceptionSchema,
  ApprovalRuleContentRequiredExceptionSchema,
  InvalidApprovalRuleContentExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  InvalidRuleContentSha256ExceptionSchema,
  UpdatePullRequestApprovalRuleContentOutputSchema,
  UpdatePullRequestApprovalRuleContentInputSchema,
  ApprovalRuleDoesNotExistExceptionSchema,
  CannotModifyApprovalRuleFromTemplateExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
    describeRoute({
      operationId: 'UpdatePullRequestApprovalRuleContent',
      description:
        'Updates the structure of an approval rule created specifically for a pull request. For example, you can change the number of required approvers and the approval pool for approvers. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(UpdatePullRequestApprovalRuleContentOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'PullRequestDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidPullRequestIdException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'PullRequestIdRequiredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'PullRequestAlreadyClosedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PullRequestAlreadyClosedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ApprovalRuleNameRequiredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApprovalRuleNameRequiredExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidApprovalRuleNameException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidApprovalRuleNameExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ApprovalRuleDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApprovalRuleDoesNotExistExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidRuleContentSha256Exception',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRuleContentSha256ExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ApprovalRuleContentRequiredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApprovalRuleContentRequiredExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidApprovalRuleContentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidApprovalRuleContentExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'CannotModifyApprovalRuleFromTemplateException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CannotModifyApprovalRuleFromTemplateExceptionSchema),
              ),
            },
          },
        },
        '491': {
          description: 'EncryptionIntegrityChecksFailedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'EncryptionKeyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
            },
          },
        },
        '493': {
          description: 'EncryptionKeyDisabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
            },
          },
        },
        '494': {
          description: 'EncryptionKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
            },
          },
        },
        '495': {
          description: 'EncryptionKeyUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
          'x-amz-target': Type.Literal('CodeCommit_20150413.UpdatePullRequestApprovalRuleContent'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdatePullRequestApprovalRuleContentInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
