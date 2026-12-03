import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  CacheClusterNotFoundFaultSchema,
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  SnapshotAlreadyExistsFaultSchema,
  SnapshotQuotaExceededFaultSchema,
  InvalidCacheClusterStateFaultSchema,
  CreateSnapshotResultSchema,
  SnapshotFeatureNotSupportedFaultSchema,
} from '../components'

export const actionCreateSnapshotHandler = new Hono()
  .get(
    '/#Action=CreateSnapshot',
    describeRoute({
      operationId: 'GET_CreateSnapshot',
      description:
        '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateSnapshotResultSchema) } },
        },
        '480': {
          description: 'SnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(SnapshotAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'CacheClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheClusterNotFoundFaultSchema) } },
        },
        '482': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '483': {
          description: 'InvalidCacheClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheClusterStateFaultSchema) } },
        },
        '484': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '485': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '486': {
          description: 'SnapshotFeatureNotSupportedFault',
          content: { 'text/xml': { schema: resolver(SnapshotFeatureNotSupportedFaultSchema) } },
        },
        '487': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '488': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
        '489': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ReplicationGroupId: v.optional(v.string()),
        CacheClusterId: v.optional(v.string()),
        SnapshotName: v.string(),
        KmsKeyId: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateSnapshot'),
        Version: v.literal('2015-02-02'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateSnapshot',
    describeRoute({
      operationId: 'POST_CreateSnapshot',
      description:
        '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateSnapshotResultSchema) } },
        },
        '480': {
          description: 'SnapshotAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(SnapshotAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'CacheClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(CacheClusterNotFoundFaultSchema) } },
        },
        '482': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '483': {
          description: 'InvalidCacheClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheClusterStateFaultSchema) } },
        },
        '484': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '485': {
          description: 'SnapshotQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(SnapshotQuotaExceededFaultSchema) } },
        },
        '486': {
          description: 'SnapshotFeatureNotSupportedFault',
          content: { 'text/xml': { schema: resolver(SnapshotFeatureNotSupportedFaultSchema) } },
        },
        '487': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '488': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
        '489': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateSnapshot'), Version: v.literal('2015-02-02') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
