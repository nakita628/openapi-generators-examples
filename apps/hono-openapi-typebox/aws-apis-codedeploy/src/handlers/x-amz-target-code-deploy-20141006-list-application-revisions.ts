import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  ListApplicationRevisionsOutputSchema,
  ListApplicationRevisionsInputSchema,
  InvalidSortByExceptionSchema,
  InvalidSortOrderExceptionSchema,
  InvalidBucketNameFilterExceptionSchema,
  InvalidKeyPrefixFilterExceptionSchema,
  BucketNameFilterRequiredExceptionSchema,
  InvalidDeployedStateFilterExceptionSchema,
  InvalidNextTokenExceptionSchema,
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

export const xAmzTargetCodeDeploy20141006ListApplicationRevisionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListApplicationRevisions',
  describeRoute({
    operationId: 'ListApplicationRevisions',
    description: 'Lists information about revisions for an application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListApplicationRevisionsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidSortByException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidSortByExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidSortOrderException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidSortOrderExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidBucketNameFilterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidBucketNameFilterExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidKeyPrefixFilterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidKeyPrefixFilterExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'BucketNameFilterRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BucketNameFilterRequiredExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidDeployedStateFilterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeployedStateFilterExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ nextToken: Type.Optional(Type.String()) }))),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.ListApplicationRevisions'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListApplicationRevisionsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
