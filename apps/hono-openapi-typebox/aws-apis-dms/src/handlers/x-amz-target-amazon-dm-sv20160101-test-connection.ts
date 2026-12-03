import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceQuotaExceededFaultSchema,
  TestConnectionResponseSchema,
  TestConnectionMessageSchema,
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

export const xAmzTargetAmazonDmSv20160101TestConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.TestConnection',
  describeRoute({
    operationId: 'TestConnection',
    description: 'Tests the connection between the replication instance and the endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TestConnectionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceNotFoundFaultSchema)) },
        },
      },
      '481': {
        description: 'InvalidResourceStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidResourceStateFaultSchema)),
          },
        },
      },
      '482': {
        description: 'KMSKeyNotAccessibleFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
          },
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
        description: 'AccessDeniedFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedFaultSchema)) },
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
        'x-amz-target': Type.Literal('AmazonDMSv20160101.TestConnection'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(TestConnectionMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
