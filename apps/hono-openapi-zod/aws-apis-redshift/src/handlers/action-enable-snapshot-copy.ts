import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterStateFaultSchema,
  DependentServiceRequestThrottlingFaultSchema,
  LimitExceededFaultSchema,
  InvalidRetentionPeriodFaultSchema,
  UnauthorizedOperationSchema,
  SnapshotCopyGrantNotFoundFaultSchema,
  EnableSnapshotCopyResultSchema,
  IncompatibleOrderableOptionsSchema,
  CopyToRegionDisabledFaultSchema,
  SnapshotCopyAlreadyEnabledFaultSchema,
  UnknownSnapshotCopyRegionFaultSchema,
} from '../components'

export const actionEnableSnapshotCopyHandler = new Hono()
  .get(
    '/#Action=EnableSnapshotCopy',
    describeRoute({
      operationId: 'GET_EnableSnapshotCopy',
      description:
        'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EnableSnapshotCopyResultSchema) } },
        },
        '480': {
          description: 'IncompatibleOrderableOptions',
          content: { 'text/xml': { schema: resolver(IncompatibleOrderableOptionsSchema) } },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '482': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'CopyToRegionDisabledFault',
          content: { 'text/xml': { schema: resolver(CopyToRegionDisabledFaultSchema) } },
        },
        '484': {
          description: 'SnapshotCopyAlreadyEnabledFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyAlreadyEnabledFaultSchema) } },
        },
        '485': {
          description: 'UnknownSnapshotCopyRegionFault',
          content: { 'text/xml': { schema: resolver(UnknownSnapshotCopyRegionFaultSchema) } },
        },
        '486': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '487': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantNotFoundFaultSchema) } },
        },
        '488': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '489': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
        '490': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        DestinationRegion: z.string().max(2147483647),
        RetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SnapshotCopyGrantName: z.string().max(2147483647).exactOptional(),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('EnableSnapshotCopy'),
        Version: z.literal('2012-12-01'),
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
    '/#Action=EnableSnapshotCopy',
    describeRoute({
      operationId: 'POST_EnableSnapshotCopy',
      description:
        'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EnableSnapshotCopyResultSchema) } },
        },
        '480': {
          description: 'IncompatibleOrderableOptions',
          content: { 'text/xml': { schema: resolver(IncompatibleOrderableOptionsSchema) } },
        },
        '481': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '482': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '483': {
          description: 'CopyToRegionDisabledFault',
          content: { 'text/xml': { schema: resolver(CopyToRegionDisabledFaultSchema) } },
        },
        '484': {
          description: 'SnapshotCopyAlreadyEnabledFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyAlreadyEnabledFaultSchema) } },
        },
        '485': {
          description: 'UnknownSnapshotCopyRegionFault',
          content: { 'text/xml': { schema: resolver(UnknownSnapshotCopyRegionFaultSchema) } },
        },
        '486': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '487': {
          description: 'SnapshotCopyGrantNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotCopyGrantNotFoundFaultSchema) } },
        },
        '488': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '489': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
        '490': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('EnableSnapshotCopy'), Version: z.literal('2012-12-01') }),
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
