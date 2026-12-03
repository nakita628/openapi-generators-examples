import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StringSchema,
  ServiceUpdateStatusSchema,
  TStampSchema,
  UpdateActionStatusSchema,
} from '../components'

export const actionDescribeUpdateActionsHandler = new Hono()
  .get(
    '/#Action=DescribeUpdateActions',
    sValidator(
      'query',
      type({
        'ServiceUpdateName?': 'string',
        'ReplicationGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        'CacheClusterIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        'Engine?': 'string',
        'ServiceUpdateStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ServiceUpdateStatusSchema).array()).and(type('unknown[] <= 3')),
        ),
        'ServiceUpdateTimeRange?': type({
          'StartTime?': type(TStampSchema).and(
            type('unknown').describe('The start time of the time range filter'),
          ),
          'EndTime?': type(TStampSchema).and(
            type('unknown').describe('The end time of the time range filter'),
          ),
        }).describe(
          'Filters update actions from the service updates that are in available status during the time range.',
        ),
        'UpdateActionStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UpdateActionStatusSchema).array()).and(type('unknown[] <= 9')),
        ),
        'ShowNodeLevelUpdateStatus?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': 'string',
        Action: "'DescribeUpdateActions'",
        Version: "'2015-02-02'",
      }),
    ),
    sValidator(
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
    '/#Action=DescribeUpdateActions',
    sValidator(
      'query',
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeUpdateActions'",
        Version: "'2015-02-02'",
      }),
    ),
    sValidator(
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
