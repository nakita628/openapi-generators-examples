import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  GlobalReplicationGroupNotFoundFaultSchema,
  InvalidGlobalReplicationGroupStateFaultSchema,
  DeleteGlobalReplicationGroupResultSchema,
} from '../components'

export const actionDeleteGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=DeleteGlobalReplicationGroup',
    describeRoute({
      operationId: 'GET_DeleteGlobalReplicationGroup',
      description:
        '<p>Deleting a Global datastore is a two-step process: </p> <ul> <li> <p>First, you must <a>DisassociateGlobalReplicationGroup</a> to remove the secondary clusters in the Global datastore.</p> </li> <li> <p>Once the Global datastore contains only the primary cluster, you can use the <code>DeleteGlobalReplicationGroup</code> API to delete the Global datastore while retainining the primary cluster using <code>RetainPrimaryReplicationGroup=true</code>.</p> </li> </ul> <p>Since the Global Datastore has only a primary cluster, you can delete the Global Datastore while retaining the primary by setting <code>RetainPrimaryReplicationGroup=true</code>. The primary cluster is never deleted when deleting a Global Datastore. It can only be deleted when it no longer is associated with any Global Datastore.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteGlobalReplicationGroupResultSchema) } },
        },
        '480': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        GlobalReplicationGroupId: z.string(),
        RetainPrimaryReplicationGroup: z.stringbool(),
        Action: z.literal('DeleteGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteGlobalReplicationGroup',
    describeRoute({
      operationId: 'POST_DeleteGlobalReplicationGroup',
      description:
        '<p>Deleting a Global datastore is a two-step process: </p> <ul> <li> <p>First, you must <a>DisassociateGlobalReplicationGroup</a> to remove the secondary clusters in the Global datastore.</p> </li> <li> <p>Once the Global datastore contains only the primary cluster, you can use the <code>DeleteGlobalReplicationGroup</code> API to delete the Global datastore while retainining the primary cluster using <code>RetainPrimaryReplicationGroup=true</code>.</p> </li> </ul> <p>Since the Global Datastore has only a primary cluster, you can delete the Global Datastore while retaining the primary by setting <code>RetainPrimaryReplicationGroup=true</code>. The primary cluster is never deleted when deleting a Global Datastore. It can only be deleted when it no longer is associated with any Global Datastore.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteGlobalReplicationGroupResultSchema) } },
        },
        '480': {
          description: 'GlobalReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidGlobalReplicationGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidGlobalReplicationGroupStateFaultSchema) },
          },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
