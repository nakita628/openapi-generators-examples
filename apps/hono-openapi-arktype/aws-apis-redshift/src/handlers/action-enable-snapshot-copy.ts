import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        DestinationRegion: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'RetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SnapshotCopyGrantName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: "'EnableSnapshotCopy'",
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
    validator('query', type({ Action: "'EnableSnapshotCopy'", Version: "'2012-12-01'" })),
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
