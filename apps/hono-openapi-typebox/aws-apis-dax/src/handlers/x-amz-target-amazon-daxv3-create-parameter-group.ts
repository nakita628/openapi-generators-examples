import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterGroupStateFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  CreateParameterGroupResponseSchema,
  CreateParameterGroupRequestSchema,
  ParameterGroupQuotaExceededFaultSchema,
  ParameterGroupAlreadyExistsFaultSchema,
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

export const xAmzTargetAmazonDaxv3CreateParameterGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.CreateParameterGroup',
  describeRoute({
    operationId: 'CreateParameterGroup',
    description:
      'Creates a new parameter group. A parameter group is a collection of parameters that you apply to all of the nodes in a DAX cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateParameterGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ParameterGroupQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParameterGroupQuotaExceededFaultSchema)),
          },
        },
      },
      '481': {
        description: 'ParameterGroupAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ParameterGroupAlreadyExistsFaultSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterGroupStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterGroupStateFaultSchema)),
          },
        },
      },
      '483': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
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
        'x-amz-target': Type.Literal('AmazonDAXV3.CreateParameterGroup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateParameterGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
