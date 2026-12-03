import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  QueryHistoryRequestSchema,
  QueryHistoryResponseSchema,
  QueryRequestSchema,
  QueryResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/records:queryHistoryRecord',
    describeRoute({
      description:
        'Queries the Chrome User Experience Report for a timeseries `history record` for a given site. Returns a `history record` that contains one or more `metric timeseries` corresponding to performance data about the requested site.',
      operationId: 'chromeuxreport.records.queryHistoryRecord',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QueryHistoryResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['records'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', QueryHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/records:queryRecord',
    describeRoute({
      description:
        'Queries the Chrome User Experience for a single `record` for a given site. Returns a `record` that contains one or more `metrics` corresponding to performance data about the requested site.',
      operationId: 'chromeuxreport.records.queryRecord',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QueryResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['records'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', QueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
