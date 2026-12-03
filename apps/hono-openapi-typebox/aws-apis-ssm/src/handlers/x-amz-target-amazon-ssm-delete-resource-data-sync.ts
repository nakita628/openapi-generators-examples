import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  ResourceDataSyncInvalidConfigurationExceptionSchema,
  DeleteResourceDataSyncResultSchema,
  DeleteResourceDataSyncRequestSchema,
  ResourceDataSyncNotFoundExceptionSchema,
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

export const xAmzTargetAmazonSsmDeleteResourceDataSyncHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteResourceDataSync',
  describeRoute({
    operationId: 'DeleteResourceDataSync',
    description:
      "Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteResourceDataSyncResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'ResourceDataSyncNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceDataSyncNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceDataSyncInvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(ResourceDataSyncInvalidConfigurationExceptionSchema),
            ),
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
        'x-amz-target': Type.Literal('AmazonSSM.DeleteResourceDataSync'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteResourceDataSyncRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
