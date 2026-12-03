import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RepositoryNameRequiredExceptionSchema,
  InvalidRepositoryNameExceptionSchema,
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  CreateRepositoryOutputSchema,
  CreateRepositoryInputSchema,
  RepositoryNameExistsExceptionSchema,
  InvalidRepositoryDescriptionExceptionSchema,
  RepositoryLimitExceededExceptionSchema,
  InvalidTagsMapExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidSystemTagUsageExceptionSchema,
  TagPolicyExceptionSchema,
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

export const xAmzTargetCodeCommit20150413CreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.CreateRepository',
  describeRoute({
    operationId: 'CreateRepository',
    description: 'Creates a new, empty repository.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateRepositoryOutputSchema)),
          },
        },
      },
      '480': {
        description: 'RepositoryNameExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryNameExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'RepositoryNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryNameRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidRepositoryNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRepositoryNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidRepositoryDescriptionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRepositoryDescriptionExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RepositoryLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryLimitExceededExceptionSchema)),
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
      '490': {
        description: 'InvalidTagsMapException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTagsMapExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'TooManyTagsException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
        },
      },
      '492': {
        description: 'InvalidSystemTagUsageException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidSystemTagUsageExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'TagPolicyException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TagPolicyExceptionSchema)) },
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.CreateRepository'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateRepositoryInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
