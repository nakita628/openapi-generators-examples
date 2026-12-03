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
  CreatePullRequestApprovalRuleOutputSchema,
  CreatePullRequestApprovalRuleInputSchema,
  ApprovalRuleNameRequiredExceptionSchema,
  InvalidApprovalRuleNameExceptionSchema,
  ApprovalRuleNameAlreadyExistsExceptionSchema,
  ApprovalRuleContentRequiredExceptionSchema,
  InvalidApprovalRuleContentExceptionSchema,
  NumberOfRulesExceededExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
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

export const xAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
  describeRoute({
    operationId: 'CreatePullRequestApprovalRule',
    description: 'Creates an approval rule for a pull request.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreatePullRequestApprovalRuleOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApprovalRuleNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApprovalRuleNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidApprovalRuleNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApprovalRuleNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApprovalRuleNameAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApprovalRuleNameAlreadyExistsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ApprovalRuleContentRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApprovalRuleContentRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidApprovalRuleContentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApprovalRuleContentExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'NumberOfRulesExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NumberOfRulesExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestAlreadyClosedExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '494': {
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.CreatePullRequestApprovalRule'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreatePullRequestApprovalRuleInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
