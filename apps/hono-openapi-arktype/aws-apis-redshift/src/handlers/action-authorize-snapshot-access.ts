import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'SnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        AccountWithRestoreAccess: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'AuthorizeSnapshotAccess'",
        Version: "'2012-12-01'",
      }),
    ),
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
    validator('query', type({ Action: "'AuthorizeSnapshotAccess'", Version: "'2012-12-01'" })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
