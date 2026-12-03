import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  ResourceDataSyncInvalidConfigurationExceptionSchema,
  ResourceDataSyncNotFoundExceptionSchema,
  UpdateResourceDataSyncResultSchema,
  UpdateResourceDataSyncRequestSchema,
  ResourceDataSyncConflictExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateResourceDataSyncHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateResourceDataSync',
  describeRoute({
    operationId: 'UpdateResourceDataSync',
    description:
      "<p>Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the <code>Include only the current account</code> option, you can't edit that sync later and choose the <code>Include all accounts from my Organizations configuration</code> option. Instead, you must delete the first resource data sync, and create a new one.</p> <note> <p>This API operation only supports a resource data sync that was created with a SyncFromSource <code>SyncType</code>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateResourceDataSyncResultSchema) } },
      },
      '480': {
        description: 'ResourceDataSyncNotFoundException',
        content: {
          'application/json': { schema: resolver(ResourceDataSyncNotFoundExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceDataSyncInvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(ResourceDataSyncInvalidConfigurationExceptionSchema),
          },
        },
      },
      '482': {
        description: 'ResourceDataSyncConflictException',
        content: {
          'application/json': { schema: resolver(ResourceDataSyncConflictExceptionSchema) },
        },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateResourceDataSync'",
    }),
  ),
  validator('json', UpdateResourceDataSyncRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
