import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  ReloadTablesResponseSchema,
  ReloadTablesMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ReloadTablesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ReloadTables',
  describeRoute({
    operationId: 'ReloadTables',
    description:
      '<p>Reloads the target database table with the source data. </p> <p>You can only use this operation with a task in the <code>RUNNING</code> state, otherwise the service will throw an <code>InvalidResourceStateFault</code> exception.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ReloadTablesResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.ReloadTables'),
    }),
  ),
  validator('json', ReloadTablesMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
