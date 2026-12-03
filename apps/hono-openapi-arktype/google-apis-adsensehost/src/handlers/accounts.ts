import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountSchema,
  AccountsSchema,
  AdClientSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdUnitSchema,
  AdUnitsSchema,
  ReportSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description: 'List hosted accounts associated with this AdSense account by ad client id.',
      operationId: 'adsensehost.accounts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        filterAdClientId: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    describeRoute({
      description: 'Get information about the selected associated AdSense account.',
      operationId: 'adsensehost.accounts.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients',
    describeRoute({
      description: 'List all hosted ad clients in the specified hosted account.',
      operationId: 'adsensehost.accounts.adclients.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdClientsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId',
    describeRoute({
      description:
        "Get information about one of the ad clients in the specified publisher's AdSense account.",
      operationId: 'adsensehost.accounts.adclients.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdClientSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string', adClientId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    describeRoute({
      description: "List all ad units in the specified publisher's AdSense account.",
      operationId: 'adsensehost.accounts.adunits.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdUnitsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string', adClientId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    describeRoute({
      description: 'Update the supplied ad unit in the specified publisher AdSense account.',
      operationId: 'adsensehost.accounts.adunits.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string', adClientId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    validator('json', AdUnitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    describeRoute({
      description: 'Insert the supplied ad unit into the specified publisher AdSense account.',
      operationId: 'adsensehost.accounts.adunits.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string', adClientId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    validator('json', AdUnitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    describeRoute({
      description:
        'Update the supplied ad unit in the specified publisher AdSense account. This method supports patch semantics.',
      operationId: 'adsensehost.accounts.adunits.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string', adClientId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        adUnitId: 'string',
      }),
    ),
    validator('json', AdUnitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId',
    describeRoute({
      description: 'Get the specified host ad unit in this AdSense account.',
      operationId: 'adsensehost.accounts.adunits.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string', adClientId: 'string', adUnitId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId',
    describeRoute({
      description: 'Delete the specified ad unit from the specified publisher AdSense account.',
      operationId: 'adsensehost.accounts.adunits.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string', adClientId: 'string', adUnitId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId/adcode',
    describeRoute({
      description:
        'Get ad code for the specified ad unit, attaching the specified host custom channels.',
      operationId: 'adsensehost.accounts.adunits.getAdCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdCodeSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string', adClientId: 'string', adUnitId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'hostCustomChannelId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/reports',
    describeRoute({
      description:
        'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
      operationId: 'adsensehost.accounts.reports.generate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        startDate: 'string',
        endDate: 'string',
        'dimension?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'locale?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50000'),
        'metric?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 5000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
