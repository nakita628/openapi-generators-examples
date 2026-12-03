import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CloudHsmTagExceptionSchema,
  DescribeBackupsResponseSchema,
  DescribeBackupsRequestSchema,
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

export const xAmzTargetBaldrApiServiceDescribeBackupsHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.DescribeBackups',
  describeRoute({
    operationId: 'DescribeBackups',
    description:
      '<p>Gets information about backups of AWS CloudHSM clusters.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the backups. When the response contains only a subset of backups, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>DescribeBackups</code> request to get more backups. When you receive a response with no <code>NextToken</code> (or an empty or null value), that means there are no more backups to get.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescribeBackupsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'CloudHsmAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmAccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CloudHsmInternalFailureException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmInternalFailureExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CloudHsmInvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmInvalidRequestExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CloudHsmResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmResourceNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CloudHsmServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CloudHsmServiceExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'CloudHsmTagException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CloudHsmTagExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        'x-amz-target': Type.Literal('BaldrApiService.DescribeBackups'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DescribeBackupsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
