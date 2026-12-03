import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  NotEligibleExceptionSchema,
  ListOfferingTransactionsResultSchema,
  ListOfferingTransactionsRequestSchema,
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

export const xAmzTargetDeviceFarm20150623ListOfferingTransactionsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListOfferingTransactions',
  describeRoute({
    operationId: 'ListOfferingTransactions',
    description:
      'Returns a list of all historical purchases, renewals, and system renewal transactions for an AWS account. The list is paginated and ordered by a descending timestamp (most recent transactions are first). The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListOfferingTransactionsResultSchema)),
          },
        },
      },
      '480': {
        description: 'ArgumentException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ArgumentExceptionSchema)) },
        },
      },
      '481': {
        description: 'NotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
        },
      },
      '482': {
        description: 'NotEligibleException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotEligibleExceptionSchema)) },
        },
      },
      '483': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ServiceAccountException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceAccountExceptionSchema)),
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
        'x-amz-target': Type.Literal('DeviceFarm_20150623.ListOfferingTransactions'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListOfferingTransactionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
