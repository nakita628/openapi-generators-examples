import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  TargetNotFoundExceptionSchema,
  PutAttributesResponseSchema,
  PutAttributesRequestSchema,
  AttributeLimitExceededExceptionSchema,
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

export const xAmzTargetAmazonEc2ContainerServiceV20141113PutAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAttributes',
  describeRoute({
    operationId: 'PutAttributes',
    description:
      'Create or update an attribute on an Amazon ECS resource. If the attribute doesn\'t exist, it\'s created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use <a>DeleteAttributes</a>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PutAttributesResponseSchema)) },
        },
      },
      '480': {
        description: 'ClusterNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClusterNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TargetNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TargetNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AttributeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AttributeLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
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
        'x-amz-target': Type.Literal('AmazonEC2ContainerServiceV20141113.PutAttributes'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutAttributesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
