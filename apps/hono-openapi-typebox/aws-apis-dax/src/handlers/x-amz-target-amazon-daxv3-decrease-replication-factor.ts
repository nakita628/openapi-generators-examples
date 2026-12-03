import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidClusterStateFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  DecreaseReplicationFactorResponseSchema,
  DecreaseReplicationFactorRequestSchema,
  ClusterNotFoundFaultSchema,
  NodeNotFoundFaultSchema,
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

export const xAmzTargetAmazonDaxv3DecreaseReplicationFactorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor',
  describeRoute({
    operationId: 'DecreaseReplicationFactor',
    description:
      '<p>Removes one or more nodes from a DAX cluster.</p> <note> <p>You cannot use <code>DecreaseReplicationFactor</code> to remove the last node in a DAX cluster. If you need to do this, use <code>DeleteCluster</code> instead.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DecreaseReplicationFactorResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
        },
      },
      '481': {
        description: 'NodeNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NodeNotFoundFaultSchema)) },
        },
      },
      '482': {
        description: 'InvalidClusterStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)),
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
        'x-amz-target': Type.Literal('AmazonDAXV3.DecreaseReplicationFactor'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DecreaseReplicationFactorRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
