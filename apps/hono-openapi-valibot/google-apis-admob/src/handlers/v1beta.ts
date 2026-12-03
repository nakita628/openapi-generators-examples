import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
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
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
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
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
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
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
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
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GenerateNetworkReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
