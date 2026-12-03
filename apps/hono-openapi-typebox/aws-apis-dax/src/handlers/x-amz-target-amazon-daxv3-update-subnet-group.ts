import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SubnetGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  SubnetQuotaExceededFaultSchema,
  InvalidSubnetSchema,
  UpdateSubnetGroupResponseSchema,
  UpdateSubnetGroupRequestSchema,
  SubnetInUseSchema,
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

export const xAmzTargetAmazonDaxv3UpdateSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
  describeRoute({
    operationId: 'UpdateSubnetGroup',
    description: 'Modifies an existing subnet group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateSubnetGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'SubnetGroupNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SubnetGroupNotFoundFaultSchema)),
          },
        },
      },
      '481': {
        description: 'SubnetQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SubnetQuotaExceededFaultSchema)),
          },
        },
      },
      '482': {
        description: 'SubnetInUse',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SubnetInUseSchema)) },
        },
      },
      '483': {
        description: 'InvalidSubnet',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) },
        },
      },
      '484': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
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
        'x-amz-target': Type.Literal('AmazonDAXV3.UpdateSubnetGroup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateSubnetGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
