import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  BatchLimitExceededExceptionSchema,
  BatchGetOnPremisesInstancesOutputSchema,
  BatchGetOnPremisesInstancesInputSchema,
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

export const xAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetOnPremisesInstances',
  describeRoute({
    operationId: 'BatchGetOnPremisesInstances',
    description:
      'Gets information about one or more on-premises instances. The maximum number of on-premises instances that can be returned is 25.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BatchGetOnPremisesInstancesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InstanceNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InstanceNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInstanceNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidInstanceNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'BatchLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BatchLimitExceededExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.BatchGetOnPremisesInstances'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(BatchGetOnPremisesInstancesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
