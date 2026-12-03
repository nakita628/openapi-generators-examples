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
  CreatePullRequestOutputSchema,
  CreatePullRequestInputSchema,
  ClientRequestTokenRequiredExceptionSchema,
  InvalidClientRequestTokenExceptionSchema,
  IdempotencyParameterMismatchExceptionSchema,
  ReferenceNameRequiredExceptionSchema,
  InvalidReferenceNameExceptionSchema,
  ReferenceDoesNotExistExceptionSchema,
  ReferenceTypeNotSupportedExceptionSchema,
  TitleRequiredExceptionSchema,
  InvalidTitleExceptionSchema,
  InvalidDescriptionExceptionSchema,
  TargetsRequiredExceptionSchema,
  InvalidTargetsExceptionSchema,
  TargetRequiredExceptionSchema,
  InvalidTargetExceptionSchema,
  MultipleRepositoriesInPullRequestExceptionSchema,
  MaximumOpenPullRequestsExceededExceptionSchema,
  SourceAndDestinationAreSameExceptionSchema,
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

export const xAmzTargetCodeCommit20150413CreatePullRequestHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequest',
  describeRoute({
    operationId: 'CreatePullRequest',
    description: 'Creates a pull request in the specified repository.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreatePullRequestOutputSchema)),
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
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ClientRequestTokenRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientRequestTokenRequiredExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidClientRequestTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClientRequestTokenExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'IdempotencyParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdempotencyParameterMismatchExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'ReferenceNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReferenceNameRequiredExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidReferenceNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidReferenceNameExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'ReferenceDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReferenceDoesNotExistExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'ReferenceTypeNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReferenceTypeNotSupportedExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'TitleRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TitleRequiredExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'InvalidTitleException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTitleExceptionSchema)) },
        },
      },
      '497': {
        description: 'InvalidDescriptionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDescriptionExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'TargetsRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TargetsRequiredExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'InvalidTargetsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTargetsExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'TargetRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TargetRequiredExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'InvalidTargetException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTargetExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'MultipleRepositoriesInPullRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MultipleRepositoriesInPullRequestExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'MaximumOpenPullRequestsExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaximumOpenPullRequestsExceededExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'SourceAndDestinationAreSameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SourceAndDestinationAreSameExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.CreatePullRequest'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreatePullRequestInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
