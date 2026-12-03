import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AdClientsSchema,
  AdCodeSchema,
  AdUnitSchema,
  AdUnitsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  UrlChannelsSchema,
} from '../components'

export const adclientsHandler = new Hono()
  .get(
    '/adclients',
    describeRoute({
      description: 'List all ad clients in this AdSense account.',
      operationId: 'adsense.adclients.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdClientsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['adclients'],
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
    '/adclients/:adClientId/adunits',
    describeRoute({
      description: 'List all ad units in the specified ad client for this AdSense account.',
      operationId: 'adsense.adunits.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdUnitsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['adunits'],
    }),
    validator('param', type({ adClientId: 'string' })),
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
  .get(
    '/adclients/:adClientId/adunits/:adUnitId',
    describeRoute({
      description: 'Gets the specified ad unit in the specified ad client.',
      operationId: 'adsense.adunits.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdUnitSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['adunits'],
    }),
    validator('param', type({ adClientId: 'string', adUnitId: 'string' })),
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
    '/adclients/:adClientId/adunits/:adUnitId/adcode',
    describeRoute({
      description: 'Get ad code for the specified ad unit.',
      operationId: 'adsense.adunits.getAdCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdCodeSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['adunits'],
    }),
    validator('param', type({ adClientId: 'string', adUnitId: 'string' })),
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
    '/adclients/:adClientId/adunits/:adUnitId/customchannels',
    describeRoute({
      description: 'List all custom channels which the specified ad unit belongs to.',
      operationId: 'adsense.adunits.customchannels.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomChannelsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['adunits'],
    }),
    validator('param', type({ adClientId: 'string', adUnitId: 'string' })),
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
    '/adclients/:adClientId/customchannels',
    describeRoute({
      description: 'List all custom channels in the specified ad client for this AdSense account.',
      operationId: 'adsense.customchannels.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomChannelsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['customchannels'],
    }),
    validator('param', type({ adClientId: 'string' })),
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
    '/adclients/:adClientId/customchannels/:customChannelId',
    describeRoute({
      description: 'Get the specified custom channel from the specified ad client.',
      operationId: 'adsense.customchannels.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomChannelSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['customchannels'],
    }),
    validator('param', type({ adClientId: 'string', customChannelId: 'string' })),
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
    '/adclients/:adClientId/customchannels/:customChannelId/adunits',
    describeRoute({
      description: 'List all ad units in the specified custom channel.',
      operationId: 'adsense.customchannels.adunits.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdUnitsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['customchannels'],
    }),
    validator('param', type({ adClientId: 'string', customChannelId: 'string' })),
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
  .get(
    '/adclients/:adClientId/urlchannels',
    describeRoute({
      description: 'List all URL channels in the specified ad client for this AdSense account.',
      operationId: 'adsense.urlchannels.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UrlChannelsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['urlchannels'],
    }),
    validator('param', type({ adClientId: 'string' })),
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
