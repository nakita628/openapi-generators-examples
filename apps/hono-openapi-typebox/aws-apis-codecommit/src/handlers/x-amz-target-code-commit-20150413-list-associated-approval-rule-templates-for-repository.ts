import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  InvalidContinuationTokenExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
  ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema,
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

export const xAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    describeRoute({
      operationId: 'ListAssociatedApprovalRuleTemplatesForRepository',
      description:
        'Lists all approval rule templates that are associated with a specified repository.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'RepositoryNameRequiredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRepositoryNameException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'RepositoryDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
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
            'CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
