import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  TooManyTagsExceptionSchema,
  InvalidSystemTagUsageExceptionSchema,
  TagPolicyExceptionSchema,
  ResourceArnRequiredExceptionSchema,
  InvalidResourceArnExceptionSchema,
  UntagResourceInputSchema,
  TagKeysListRequiredExceptionSchema,
  InvalidTagKeysListExceptionSchema,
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

export const xAmzTargetCodeCommit20150413UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      'Removes tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'RepositoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryDoesNotExistExceptionSchema)),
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
        description: 'ResourceArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceArnRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidResourceArnException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidResourceArnExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TagKeysListRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TagKeysListRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidTagKeysListException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTagKeysListExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'TooManyTagsException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
        },
      },
      '487': {
        description: 'InvalidSystemTagUsageException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidSystemTagUsageExceptionSchema)),
          },
        },
      },
      '488': {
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
        'x-amz-target': Type.Literal('CodeCommit_20150413.UntagResource'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UntagResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
