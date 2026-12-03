import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  BatchModifyClusterSnapshotsOutputMessageSchema,
  InvalidRetentionPeriodFaultSchema,
  BatchModifyClusterSnapshotsLimitExceededFaultSchema,
} from '../components'

export const actionBatchModifyClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=BatchModifyClusterSnapshots',
    describeRoute({
      operationId: 'GET_BatchModifyClusterSnapshots',
      description: 'Modifies the settings for a set of cluster snapshots.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(BatchModifyClusterSnapshotsOutputMessageSchema) },
          },
        },
        '480': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
        '481': {
          description: 'BatchModifyClusterSnapshotsLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(BatchModifyClusterSnapshotsLimitExceededFaultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        SnapshotIdentifierList: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'BatchModifyClusterSnapshots'",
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
    '/#Action=BatchModifyClusterSnapshots',
    describeRoute({
      operationId: 'POST_BatchModifyClusterSnapshots',
      description: 'Modifies the settings for a set of cluster snapshots.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(BatchModifyClusterSnapshotsOutputMessageSchema) },
          },
        },
        '480': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
        '481': {
          description: 'BatchModifyClusterSnapshotsLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(BatchModifyClusterSnapshotsLimitExceededFaultSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'BatchModifyClusterSnapshots'", Version: "'2012-12-01'" })),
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
