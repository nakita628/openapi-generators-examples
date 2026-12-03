import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GenerateMediationReportRequestSchema,
  GenerateMediationReportResponseSchema,
  GenerateNetworkReportRequestSchema,
  GenerateNetworkReportResponseSchema,
  ListAdSourcesResponseSchema,
  ListAdUnitsResponseSchema,
  ListAppsResponseSchema,
  ListPublisherAccountsResponseSchema,
  PublisherAccountSchema,
} from '../components'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accounts',
    describeRoute({
      description:
        'Lists the AdMob publisher account that was most recently signed in to from the AdMob UI. For more information, see https://support.google.com/admob/answer/10243672.',
      operationId: 'admob.accounts.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListPublisherAccountsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.report'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.report'],
        },
      ],
      tags: ['accounts'],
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/:name',
    describeRoute({
      description: 'Gets information about the specified AdMob publisher account.',
      operationId: 'admob.accounts.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PublisherAccountSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.report'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.report'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ name: 'string' })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/:parent/adSources',
    describeRoute({
      description: 'List the ad sources.',
      operationId: 'admob.accounts.adSources.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListAdSourcesResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['accounts'],
    }),
    validator('param', type({ parent: 'string' })),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/:parent/adUnits',
    describeRoute({
      description: 'List the ad units under the specified AdMob account.',
      operationId: 'admob.accounts.adUnits.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListAdUnitsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ parent: 'string' })),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/:parent/apps',
    describeRoute({
      description: 'List the apps under the specified AdMob account.',
      operationId: 'admob.accounts.apps.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListAppsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ parent: 'string' })),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/:parent/mediationReport:generate',
    describeRoute({
      description:
        'Generates an AdMob mediation report based on the provided report specification. Returns result of a server-side streaming RPC. The result is returned in a sequence of responses.',
      operationId: 'admob.accounts.mediationReport.generate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GenerateMediationReportResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.report'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.report'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ parent: 'string' })),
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
    validator('json', GenerateMediationReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/:parent/networkReport:generate',
    describeRoute({
      description:
        'Generates an AdMob Network report based on the provided report specification. Returns result of a server-side streaming RPC. The result is returned in a sequence of responses.',
      operationId: 'admob.accounts.networkReport.generate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GenerateNetworkReportResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.report'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.report'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ parent: 'string' })),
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
    validator('json', GenerateNetworkReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
