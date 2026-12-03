import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundFaultSchema,
  AccessDeniedFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
  InvalidSubnetSchema,
  CreateReplicationSubnetGroupResponseSchema,
  CreateReplicationSubnetGroupMessageSchema,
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

export const xAmzTargetAmazonDmSv20160101CreateReplicationSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
  describeRoute({
    operationId: 'CreateReplicationSubnetGroup',
    description:
      '<p>Creates a replication subnet group given a list of the subnet IDs in a VPC.</p> <p>The VPC needs to have at least one subnet in at least two availability zones in the Amazon Web Services Region, otherwise the service will throw a <code>ReplicationSubnetGroupDoesNotCoverEnoughAZs</code> exception.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateReplicationSubnetGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedFaultSchema)) },
        },
      },
      '481': {
        description: 'ResourceAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsFaultSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceNotFoundFaultSchema)) },
        },
      },
      '483': {
        description: 'ResourceQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceQuotaExceededFaultSchema)),
          },
        },
      },
      '484': {
        description: 'ReplicationSubnetGroupDoesNotCoverEnoughAZs',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidSubnet',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) },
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
        'x-amz-target': Type.Literal('AmazonDMSv20160101.CreateReplicationSubnetGroup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateReplicationSubnetGroupMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
