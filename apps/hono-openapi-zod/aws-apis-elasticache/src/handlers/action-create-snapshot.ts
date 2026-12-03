import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ReplicationGroupId: z.string().exactOptional(),
        CacheClusterId: z.string().exactOptional(),
        SnapshotName: z.string(),
        KmsKeyId: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateSnapshot'),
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
      z.object({ Action: z.literal('CreateSnapshot'), Version: z.literal('2015-02-02') }),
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
