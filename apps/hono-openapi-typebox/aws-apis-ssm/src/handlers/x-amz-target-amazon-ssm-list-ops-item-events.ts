import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemInvalidParameterExceptionSchema,
  ListOpsItemEventsResponseSchema,
  ListOpsItemEventsRequestSchema,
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

export const xAmzTargetAmazonSsmListOpsItemEventsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListOpsItemEvents',
  describeRoute({
    operationId: 'ListOpsItemEvents',
    description:
      'Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListOpsItemEventsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'OpsItemNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsItemNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OpsItemLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsItemLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsItemInvalidParameterExceptionSchema)),
          },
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
        'x-amz-target': Type.Literal('AmazonSSM.ListOpsItemEvents'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListOpsItemEventsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
