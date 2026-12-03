import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ErrorGroupSchema, ReportedErrorEventSchema } from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:groupName',
    sValidator('param', z.object({ groupName: z.string() })),
    sValidator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ErrorGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:projectName/events',
    sValidator('param', z.object({ projectName: z.string() })),
    sValidator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        'serviceFilter.resourceType': z.string().exactOptional(),
        'serviceFilter.service': z.string().exactOptional(),
        'serviceFilter.version': z.string().exactOptional(),
        'timeRange.period': z
          .enum([
            'PERIOD_UNSPECIFIED',
            'PERIOD_1_HOUR',
            'PERIOD_6_HOURS',
            'PERIOD_1_DAY',
            'PERIOD_1_WEEK',
            'PERIOD_30_DAYS',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/:projectName/events',
    sValidator('param', z.object({ projectName: z.string() })),
    sValidator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:projectName/events:report',
    sValidator('param', z.object({ projectName: z.string() })),
    sValidator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ReportedErrorEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:projectName/groupStats',
    sValidator('param', z.object({ projectName: z.string() })),
    sValidator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        alignment: z
          .enum([
            'ERROR_COUNT_ALIGNMENT_UNSPECIFIED',
            'ALIGNMENT_EQUAL_ROUNDED',
            'ALIGNMENT_EQUAL_AT_END',
          ])
          .exactOptional(),
        alignmentTime: z.string().exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order: z
          .enum([
            'GROUP_ORDER_UNSPECIFIED',
            'COUNT_DESC',
            'LAST_SEEN_DESC',
            'CREATED_DESC',
            'AFFECTED_USERS_DESC',
          ])
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        'serviceFilter.resourceType': z.string().exactOptional(),
        'serviceFilter.service': z.string().exactOptional(),
        'serviceFilter.version': z.string().exactOptional(),
        'timeRange.period': z
          .enum([
            'PERIOD_UNSPECIFIED',
            'PERIOD_1_HOUR',
            'PERIOD_6_HOURS',
            'PERIOD_1_DAY',
            'PERIOD_1_WEEK',
            'PERIOD_30_DAYS',
          ])
          .exactOptional(),
        timedCountDuration: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
