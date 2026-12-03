import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  ApplyPendingMaintenanceActionResponseSchema,
  ApplyPendingMaintenanceActionMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ApplyPendingMaintenanceActionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
  describeRoute({
    operationId: 'ApplyPendingMaintenanceAction',
    description:
      'Applies a pending maintenance action to a resource (for example, to a replication instance).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ApplyPendingMaintenanceActionResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.ApplyPendingMaintenanceAction'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ApplyPendingMaintenanceActionMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
