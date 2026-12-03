import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnsupportedOperationFaultSchema,
  AuthorizationAlreadyExistsFaultSchema,
  AuthorizationQuotaExceededFaultSchema,
  AuthorizeSnapshotAccessResultSchema,
  ClusterSnapshotNotFoundFaultSchema,
  DependentServiceRequestThrottlingFaultSchema,
  InvalidClusterSnapshotStateFaultSchema,
  LimitExceededFaultSchema,
} from '../components'

export const actionAuthorizeSnapshotAccessHandler = new Hono()
  .get(
    '/#Action=AuthorizeSnapshotAccess',
    describeRoute({
      operationId: 'GET_AuthorizeSnapshotAccess',
      description:
        '<p>Authorizes the specified Amazon Web Services account to restore the specified snapshot.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AuthorizeSnapshotAccessResultSchema) } },
        },
        '480': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AuthorizationAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AuthorizationAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'AuthorizationQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(AuthorizationQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
        '484': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '485': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        AccountWithRestoreAccess: z.string().max(2147483647),
        Action: z.literal('AuthorizeSnapshotAccess'),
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
    '/#Action=AuthorizeSnapshotAccess',
    describeRoute({
      operationId: 'POST_AuthorizeSnapshotAccess',
      description:
        '<p>Authorizes the specified Amazon Web Services account to restore the specified snapshot.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AuthorizeSnapshotAccessResultSchema) } },
        },
        '480': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '481': {
          description: 'AuthorizationAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(AuthorizationAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'AuthorizationQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(AuthorizationQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
        '484': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '485': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '486': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('AuthorizeSnapshotAccess'), Version: z.literal('2012-12-01') }),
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
