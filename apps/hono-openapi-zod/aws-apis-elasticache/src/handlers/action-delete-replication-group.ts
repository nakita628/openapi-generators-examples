import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  SnapshotAlreadyExistsFaultSchema,
  SnapshotQuotaExceededFaultSchema,
  SnapshotFeatureNotSupportedFaultSchema,
  DeleteReplicationGroupResultSchema,
} from '../components'

export const actionDeleteReplicationGroupHandler = new Hono()
  .get(
    '/#Action=DeleteReplicationGroup',
    describeRoute({
      operationId: 'GET_DeleteReplicationGroup',
      description:
        '<p>Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting <code>RetainPrimaryCluster=true</code>.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteReplicationGroupResultSchema) } },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '482': {
          description: 'SnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(SnapshotAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'SnapshotFeatureNotSupportedFault',
          content: { 'text/xml': { schema: resolver(SnapshotFeatureNotSupportedFaultSchema) } },
        },
        '484': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '485': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '486': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ReplicationGroupId: z.string(),
        RetainPrimaryCluster: z.stringbool().exactOptional(),
        FinalSnapshotIdentifier: z.string().exactOptional(),
        Action: z.literal('DeleteReplicationGroup'),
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
    '/#Action=DeleteReplicationGroup',
    describeRoute({
      operationId: 'POST_DeleteReplicationGroup',
      description:
        '<p>Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting <code>RetainPrimaryCluster=true</code>.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteReplicationGroupResultSchema) } },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '482': {
          description: 'SnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(SnapshotAlreadyExistsFaultSchema) } },
        },
        '483': {
          description: 'SnapshotFeatureNotSupportedFault',
          content: { 'text/xml': { schema: resolver(SnapshotFeatureNotSupportedFaultSchema) } },
        },
        '484': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '485': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '486': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteReplicationGroup'), Version: z.literal('2015-02-02') }),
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
