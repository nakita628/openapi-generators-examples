import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  ResourceDataSyncInvalidConfigurationExceptionSchema,
  ResourceDataSyncNotFoundExceptionSchema,
  UpdateResourceDataSyncResultSchema,
  UpdateResourceDataSyncRequestSchema,
  ResourceDataSyncConflictExceptionSchema,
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

export const xAmzTargetAmazonSsmUpdateResourceDataSyncHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateResourceDataSync',
  describeRoute({
    operationId: 'UpdateResourceDataSync',
    description:
      "<p>Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the <code>Include only the current account</code> option, you can't edit that sync later and choose the <code>Include all accounts from my Organizations configuration</code> option. Instead, you must delete the first resource data sync, and create a new one.</p> <note> <p>This API operation only supports a resource data sync that was created with a SyncFromSource <code>SyncType</code>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateResourceDataSyncResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceDataSyncNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceDataSyncNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceDataSyncInvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(ResourceDataSyncInvalidConfigurationExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'ResourceDataSyncConflictException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceDataSyncConflictExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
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
        'x-amz-target': Type.Literal('AmazonSSM.UpdateResourceDataSync'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateResourceDataSyncRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
