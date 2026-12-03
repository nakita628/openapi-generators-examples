import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  TagRequiredExceptionSchema,
  InvalidTagExceptionSchema,
  TagLimitExceededExceptionSchema,
  InstanceLimitExceededExceptionSchema,
  InstanceNotRegisteredExceptionSchema,
  RemoveTagsFromOnPremisesInstancesInputSchema,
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

export const xAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances',
  describeRoute({
    operationId: 'RemoveTagsFromOnPremisesInstances',
    description: 'Removes one or more tags from one or more on-premises instances.',
    responses: {
      '200': { description: 'Success' },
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
        description: 'TagRequiredException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TagRequiredExceptionSchema)) },
        },
      },
      '483': {
        description: 'InvalidTagException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTagExceptionSchema)) },
        },
      },
      '484': {
        description: 'TagLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TagLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InstanceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InstanceLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InstanceNotRegisteredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InstanceNotRegisteredExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(RemoveTagsFromOnPremisesInstancesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
