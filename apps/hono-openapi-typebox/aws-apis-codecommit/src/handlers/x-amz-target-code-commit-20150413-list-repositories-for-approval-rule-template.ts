import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(
                toStandardSchemaV1(ListRepositoriesForApprovalRuleTemplateOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ApprovalRuleTemplateNameRequiredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApprovalRuleTemplateNameRequiredExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidApprovalRuleTemplateNameException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidApprovalRuleTemplateNameExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ApprovalRuleTemplateDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApprovalRuleTemplateDoesNotExistExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidMaxResultsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidMaxResultsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidContinuationTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidContinuationTokenExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'EncryptionIntegrityChecksFailedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'EncryptionKeyAccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'EncryptionKeyDisabledException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'EncryptionKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
            },
          },
        },
        '489': {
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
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
          'x-amz-target': Type.Literal(
            'CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ListRepositoriesForApprovalRuleTemplateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
