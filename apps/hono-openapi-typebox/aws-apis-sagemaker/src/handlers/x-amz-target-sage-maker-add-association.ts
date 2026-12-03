import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddAssociationResponseSchema,
  AddAssociationRequestSchema,
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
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

export const xAmzTargetSageMakerAddAssociationHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.AddAssociation',
  describeRoute({
    operationId: 'AddAssociation',
    description:
      'Creates an <i>association</i> between the source and the destination. A source can be associated with multiple destinations, and a destination can be associated with multiple sources. An association is a lineage tracking entity. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AddAssociationResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceNotFoundSchema)) },
        },
      },
      '481': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceLimitExceededSchema)) },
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
        'x-amz-target': Type.Literal('SageMaker.AddAssociation'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AddAssociationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
