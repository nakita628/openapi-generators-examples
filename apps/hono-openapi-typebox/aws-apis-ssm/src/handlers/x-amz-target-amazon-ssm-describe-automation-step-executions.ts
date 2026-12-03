import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  InvalidFilterKeySchema,
  InvalidFilterValueSchema,
  DescribeAutomationStepExecutionsResultSchema,
  DescribeAutomationStepExecutionsRequestSchema,
  AutomationExecutionNotFoundExceptionSchema,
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

export const xAmzTargetAmazonSsmDescribeAutomationStepExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAutomationStepExecutions',
  describeRoute({
    operationId: 'DescribeAutomationStepExecutions',
    description:
      'Information about all active and terminated step executions in an Automation workflow.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescribeAutomationStepExecutionsResultSchema)),
          },
        },
      },
      '480': {
        description: 'AutomationExecutionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AutomationExecutionNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidNextToken',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidNextTokenSchema)) },
        },
      },
      '482': {
        description: 'InvalidFilterKey',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidFilterKeySchema)) },
        },
      },
      '483': {
        description: 'InvalidFilterValue',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidFilterValueSchema)) },
        },
      },
      '484': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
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
        'x-amz-target': Type.Literal('AmazonSSM.DescribeAutomationStepExecutions'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DescribeAutomationStepExecutionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
